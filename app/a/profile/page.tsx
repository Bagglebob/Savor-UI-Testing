import BottomNav from "@/components/BottomNav";
import styles from "../messages/messages.module.css";

// Not part of any test task; a fixed example profile so the Profile tab never leads to a dead end
export default function ProfilePage() {
  return (
    <>
      <main className={styles.listPage}>
        <h1 className={styles.screenLabel}>PROFILE</h1>
        <div className={styles.profileCard}>
          <p className={styles.detailLabel}>YOUR TASTES</p>
          <p className={styles.detailText}>Italian, Japanese and a good glass of wine</p>
          <p className={styles.detailLabel}>LOCATION</p>
          <p className={styles.detailText}>San Francisco · distances are measured from here</p>
        </div>
      </main>
      <BottomNav active="profile" />
    </>
  );
}
