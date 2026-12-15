"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Eye,
  EyeOff,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { parseApiError, withAdminToken } from "@/lib/news";
import { COUNTER_ICONS, counterIcon, formatCount } from "@/lib/counters";

let tempId = 0;
const blankCounter = (group) => ({
  key: `new-${++tempId}`,
  id: null,
  label: "",
  value: 0,
  suffix: "+",
  icon: "school",
  group: group || "Education",
  is_visible: true,
});

const withKeys = (rows) => rows.map((r) => ({ ...r, key: `id-${r.id}` }));

export default function AdminCountersPage() {
  const [counters, setCounters] = useState([]);
  const [dashboardEnabled, setDashboardEnabled] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    (async () => {
      try {
        const res = await withAdminToken().get("/admin/counters");
        setCounters(withKeys(res?.data?.counters || []));
        setDashboardEnabled(Boolean(res?.data?.dashboard_enabled));
      } catch (e) {
        toast.error("Could not load counters", { description: parseApiError(e).message });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const groups = useMemo(
    () => [...new Set(counters.map((c) => c.group).filter(Boolean))],
    [counters]
  );

  const change = (next) => {
    setCounters(next);
    setDirty(true);
  };
  const update = (key, field, value) =>
    change(counters.map((c) => (c.key === key ? { ...c, [field]: value } : c)));
  const move = (index, dir) => {
    const next = [...counters];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    change(next);
  };
  const remove = (key) => {
    const item = counters.find((c) => c.key === key);
    if (!window.confirm(`Remove "${item?.label || "this counter"}" from the homepage?`)) return;
    change(counters.filter((c) => c.key !== key));
  };

  const save = async () => {
    setSaving(true);
    setErrors({});
    try {
      const res = await withAdminToken().put("/admin/counters", {
        dashboard_enabled: dashboardEnabled,
        counters: counters.map((c) => ({
          id: c.id,
          label: c.label,
          value: c.value === "" ? null : Number(c.value),
          suffix: c.suffix,
          icon: c.icon,
          group: c.group,
          is_visible: c.is_visible,
        })),
      });
      setCounters(withKeys(res?.data?.counters || []));
      setDashboardEnabled(Boolean(res?.data?.dashboard_enabled));
      setDirty(false);
      toast.success("Saved: the homepage now shows these numbers");
    } catch (e) {
      const err = parseApiError(e);
      setErrors(err.errors || {});
      toast.error("Could not save", { description: err.message });
    } finally {
      setSaving(false);
    }
  };

  const fieldError = (i, field) => errors[`counters.${i}.${field}`]?.[0];

  return (
    <div className="admin-events-page">
      <style jsx>{`
        .hbtn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 10px 16px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 14px;
          border: 1px solid #e5e0cf;
          background: #fff;
          color: #121235;
          cursor: pointer;
        }
        .hbtn.primary {
          background: #ddba3a;
          border-color: #ddba3a;
        }
        .hbtn:disabled {
          opacity: 0.6;
          cursor: default;
        }
        .panel {
          background: #fff;
          border: 1px solid #ece7d6;
          border-radius: 18px;
          padding: 18px 20px;
          margin: 18px 0;
        }
        .switch-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .switch-row strong {
          display: block;
          color: #121235;
          font-size: 15px;
        }
        .switch-row span {
          color: #777;
          font-size: 13px;
        }
        .seg {
          display: inline-flex;
          background: #f5f3ec;
          border-radius: 999px;
          padding: 4px;
        }
        .seg button {
          border: 0;
          background: transparent;
          padding: 7px 16px;
          border-radius: 999px;
          font-weight: 700;
          font-size: 13px;
          color: #555;
          cursor: pointer;
        }
        .seg button.on {
          background: #ddba3a;
          color: #121235;
        }
        .table-wrap {
          overflow-x: auto;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          min-width: 860px;
        }
        th {
          text-align: left;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: #888;
          padding: 8px 6px;
          border-bottom: 1px solid #eee;
        }
        td {
          padding: 10px 6px;
          border-bottom: 1px solid #f3f0e6;
          vertical-align: top;
        }
        tr.hidden-row td {
          opacity: 0.55;
        }
        input,
        select {
          border: 1px solid #e5e0cf;
          border-radius: 10px;
          padding: 8px 10px;
          font-size: 14px;
          background: #fff;
          width: 100%;
        }
        input.num {
          width: 130px;
        }
        input.suffix {
          width: 56px;
        }
        .err {
          color: #b42318;
          font-size: 12px;
          margin-top: 4px;
        }
        .icon-cell {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 170px;
        }
        .preview {
          font-size: 12px;
          color: #999;
          margin-top: 4px;
        }
        .row-actions {
          display: flex;
          gap: 4px;
        }
        .ibtn {
          border: 1px solid #ece7d6;
          background: #fff;
          border-radius: 8px;
          padding: 6px;
          cursor: pointer;
          color: #555;
          display: inline-flex;
        }
        .ibtn:disabled {
          opacity: 0.35;
          cursor: default;
        }
        .ibtn.danger {
          color: #b42318;
        }
        .footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 14px;
          flex-wrap: wrap;
        }
        .unsaved {
          color: #b7791f;
          font-weight: 700;
          font-size: 13px;
        }
      `}</style>

      <section className="admin-page-hero">
        <div className="admin-page-hero-content">
          <div>
            <div className="admin-eyebrow">
              <BarChart3 className="h-4 w-4" />
              Counters
            </div>
            <h1 className="admin-page-title">The Number That Counts</h1>
            <p className="admin-page-subtitle">
              Edit the numbers shown on the homepage. Visitors see them as
              circles, and can switch to a dashboard view that groups them.
            </p>
          </div>
          <button className="hbtn primary" onClick={save} disabled={saving || loading || !dirty}>
            <Save className="h-4 w-4" />
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </section>

      <div className="panel switch-row">
        <div>
          <strong>Dashboard view for visitors</strong>
          <span>
            When on, the homepage shows a Highlights / Dashboard switch above the numbers.
          </span>
        </div>
        <div className="seg" role="group" aria-label="Dashboard view">
          <button
            className={!dashboardEnabled ? "on" : ""}
            onClick={() => {
              setDashboardEnabled(false);
              setDirty(true);
            }}
          >
            Highlights only
          </button>
          <button
            className={dashboardEnabled ? "on" : ""}
            onClick={() => {
              setDashboardEnabled(true);
              setDirty(true);
            }}
          >
            Highlights + Dashboard
          </button>
        </div>
      </div>

      <div className="panel">
        {loading ? (
          <p>Loading…</p>
        ) : (
          <>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Icon</th>
                    <th>Label</th>
                    <th>Number</th>
                    <th>After</th>
                    <th>Group (dashboard)</th>
                    <th>Order</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {counters.map((c, i) => (
                    <tr key={c.key} className={c.is_visible ? "" : "hidden-row"}>
                      <td>
                        <div className="icon-cell">
                          <FontAwesomeIcon
                            icon={counterIcon(c.icon)}
                            style={{ color: "#ddba3a", fontSize: 22, width: 26 }}
                          />
                          <select
                            value={c.icon}
                            onChange={(e) => update(c.key, "icon", e.target.value)}
                            aria-label="Icon"
                          >
                            {Object.entries(COUNTER_ICONS).map(([key, v]) => (
                              <option key={key} value={key}>
                                {v.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                      <td>
                        <input
                          value={c.label}
                          maxLength={100}
                          placeholder="e.g. School Students"
                          onChange={(e) => update(c.key, "label", e.target.value)}
                          aria-label="Label"
                        />
                        {fieldError(i, "label") && <div className="err">{fieldError(i, "label")}</div>}
                      </td>
                      <td>
                        <input
                          className="num"
                          type="number"
                          min="0"
                          step="1"
                          value={c.value}
                          onChange={(e) => update(c.key, "value", e.target.value)}
                          aria-label="Number"
                        />
                        <div className="preview">
                          Shows as {formatCount(c.value)}
                          {c.suffix}
                        </div>
                        {fieldError(i, "value") && <div className="err">{fieldError(i, "value")}</div>}
                      </td>
                      <td>
                        <input
                          className="suffix"
                          value={c.suffix ?? ""}
                          maxLength={10}
                          onChange={(e) => update(c.key, "suffix", e.target.value)}
                          aria-label="Text after the number"
                        />
                      </td>
                      <td>
                        <input
                          value={c.group}
                          maxLength={40}
                          list="counter-groups"
                          onChange={(e) => update(c.key, "group", e.target.value)}
                          aria-label="Group"
                        />
                        {fieldError(i, "group") && <div className="err">{fieldError(i, "group")}</div>}
                      </td>
                      <td>
                        <div className="row-actions">
                          <button className="ibtn" onClick={() => move(i, -1)} disabled={i === 0} title="Move up">
                            <ArrowUp className="h-4 w-4" />
                          </button>
                          <button
                            className="ibtn"
                            onClick={() => move(i, 1)}
                            disabled={i === counters.length - 1}
                            title="Move down"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                      <td>
                        <div className="row-actions">
                          <button
                            className="ibtn"
                            onClick={() => update(c.key, "is_visible", !c.is_visible)}
                            title={c.is_visible ? "Hide from homepage" : "Show on homepage"}
                          >
                            {c.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                          </button>
                          <button
                            className="ibtn danger"
                            onClick={() => remove(c.key)}
                            disabled={counters.length === 1}
                            title="Remove"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <datalist id="counter-groups">
                {groups.map((g) => (
                  <option key={g} value={g} />
                ))}
              </datalist>
            </div>

            <div className="footer">
              <button
                className="hbtn"
                onClick={() => change([...counters, blankCounter(groups[groups.length - 1])])}
                disabled={counters.length >= 24}
              >
                <Plus className="h-4 w-4" /> Add counter
              </button>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                {dirty && <span className="unsaved">Unsaved changes</span>}
                <button className="hbtn primary" onClick={save} disabled={saving || !dirty}>
                  <Save className="h-4 w-4" />
                  {saving ? "Saving…" : "Save changes"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
