const interests = ["พัฒนาระบบ", "ออกแบบเว็บไซต์", "พัฒนาเกม"];

export default function Home() {
  return (
    <main className="page-shell">
      <article className="profile">
        <header className="profile-header">
          <p className="eyebrow">ประวัติส่วนตัว</p>
          <h1>นายศิวกร แสงวิรุณ</h1>
          <p className="student-id">รหัสนักศึกษา <span>6721652684</span></p>
        </header>

        <div className="profile-body">
          <figure className="profile-portrait">
            <img src="/profile.jpg" alt="รูปประจำตัวของนายศิวกร แสงวิรุณ" />
            <figcaption>รูปประจำตัว</figcaption>
          </figure>

          <div className="profile-details">
            <section className="profile-section">
              <h2>เกี่ยวกับฉัน</h2>
              <p>
                สวัสดีครับ ผมเป็นนักศึกษาที่สนใจการสร้างเว็บไซต์และการออกแบบระบบ
                <span className="keep-together">ต่าง&nbsp;ๆ</span> สนใจที่จะเรียนรู้ประสบการณ์
                <span className="keep-together">ใหม่&nbsp;ๆ</span> และพัฒนาทักษะด้านเทคโนโลยี
                <span className="keep-together">ให้ดียิ่งขึ้น</span>
              </p>
            </section>

            <section className="profile-section">
              <h2>ความสนใจ</h2>
              <ul className="interest-list">
                {interests.map((interest) => <li key={interest}>{interest}</li>)}
              </ul>
            </section>

            <section className="profile-section">
              <h2>เป้าหมายในอนาคต</h2>
              <p>อยากพัฒนาทักษะด้านการออกแบบและพัฒนาเว็บไซต์ให้ดียิ่งขึ้น</p>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
