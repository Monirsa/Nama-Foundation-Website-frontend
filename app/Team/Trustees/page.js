import { TrusteesMember } from "./TrusteesMember";
import TrusteesPage from "./TrusteesPage";

export default function pageof() {
  return (
    <main>
      <TrusteesPage />
      <TrusteesMember />
    </main>
  );
}
