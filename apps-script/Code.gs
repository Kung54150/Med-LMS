const SHEET_USERS      = 'Users';
const SHEET_ATTEMPTS   = 'Attempts';
const SHEET_PROGRESS   = 'ContentProgress';
const SHEET_SIGNATURES = 'Signatures'; // เก็บลายเซ็นอิเล็กทรอนิกส์หลังทำข้อสอบผ่าน (ดูวิธีสร้างชีตนี้ใน SETUP_GUIDE.md)
const SHEET_OJT_TEMPLATE = 'OJT_Template'; // แท็บต้นแบบ = ไฟล์ FR ใบเซ็นชื่อ OJT ของโรงพยาบาล (Import เข้ามาเฉย ๆ ห้ามแก้ไข — สคริปต์จะคัดลอกไปสร้างชีตใหม่ทุกครั้ง ไม่แตะต้นฉบับ)

const PASS_THRESHOLD        = 0.80; // เกณฑ์ผ่านข้อสอบ 80%
const VIDEO_WATCH_THRESHOLD = 0.30; // ต้องดูคลิปอย่างน้อย 30% (ใช้ฝั่ง client ประกอบการเช็ก)

/* ---------- เนื้อหาบทเรียน/ข้อสอบ (แก้ไข/เพิ่มบทเรียนใหม่ได้ที่นี่) ---------- */
const COURSES = [

  {
    id: 'c16',
    title: 'ฝึกติดสาย EKG 12 Lead (ตำแหน่ง Chest lead และ Limb lead)',
    desc: 'แบบจำลองการติดสาย EKG 12 Lead บนหน้าอกและแขน-ขาของผู้ป่วย แตะเลือกตำแหน่งแล้วระบบให้คะแนนความแม่นยำ ผ่านเมื่อได้ตั้งแต่ 80% พร้อมเซ็นชื่อเพื่อใช้ในใบ OJT',
    thumbnail: 'https://raw.githubusercontent.com/Kung54150/Med-LMS/main/c16-ekg-placement-cover.jpg',
    category: 'Job Training',
    type: 'article',
    publishAt: '2026-12-09 00:00',
    // เนื้อหาบทนี้เป็นคำอธิบายสั้น ๆ — แบบจำลองจะเปิดหลังกดปุ่ม "เริ่มทำแบบทดสอบ" ด้านล่าง (ระบบจะบันทึกว่าเข้าเรียนบทนี้แล้ว)
    quizEmbed: 'ekgplace',
    content: `
      <p>บทเรียนนี้ฝึกการติดสาย EKG 12 Lead ให้ถูกตำแหน่ง ทั้ง Chest lead (V1–V6) และ Limb lead (RA, LA, RL, LL) ด้วยแบบจำลองบนหน้าจอ</p>
      <div style="background:#fff7ed;border-left:4px solid #f59e0b;padding:12px 14px;border-radius:8px;margin:14px 0">
        <strong>ขั้นตอน</strong>
        <ol style="margin:8px 0 0;padding-left:20px">
          <li>กดปุ่ม <strong>"เริ่มทำแบบทดสอบ"</strong> ด้านล่าง ระบบจะเปิดแบบจำลองและบันทึกว่าคุณเข้าเรียนบทนี้แล้ว</li>
          <li>เลือก <strong>โหมดสอบ</strong> แตะตำแหน่งที่ถูกต้องให้ครบ 10 จุด แล้วกดส่ง</li>
          <li>ต้องได้คะแนนรวม <strong>ตั้งแต่ 80%</strong> จึงผ่าน จากนั้นเซ็นชื่อในหน้าผลคะแนนเพื่อใช้ในใบ OJT</li>
        </ol>
      </div>
      <p style="font-size:13px;color:#6b7280">โหมดฝึกใช้ลองก่อนได้ไม่จำกัดครั้งและไม่บันทึกคะแนน ทั้งสองโหมดไม่มีไกด์ระหว่างทำ ดูเฉลยได้หลังส่งคำตอบ</p>
    `,
    quiz: []
  },

    {
    id: 'c15',
    title: 'แพ็กเกจตรวจคัดกรองความเสี่ยงโรคอัลไซเมอร์ ด้วยการตรวจเลือด (OAB)',
    desc: 'ตรวจเลือดเพียงครั้งเดียว รู้ความเสี่ยงอัลไซเมอร์ล่วงหน้า ใครควรตรวจ ราคาแพ็กเกจเทียบรายการปกติ ความแม่นยำ ระยะเวลารอผล และคำตอบที่ใช้รับสายลูกค้า',
    thumbnail: 'https://raw.githubusercontent.com/Kung54150/Med-LMS/main/c15-oab-cover.jpg',
    category: 'Package/Promotion',
    type: 'article',
    publishAt: '2026-09-29 00:00',
    reference: [
      'โรงพยาบาลเอกชัย. (2569). คัดกรองความเสี่ยงโรคอัลไซเมอร์ เพียงแค่ตรวจเลือด Oligomerized Amyloid Beta in Blood (OAB) [สื่อประชาสัมพันธ์].',
      'โรงพยาบาลเอกชัย. (2569). รายการรหัส CHK1285 และ LS370 ในระบบโรงพยาบาล [เอกสารภายใน].',
      'สภาการพยาบาล. (ม.ป.ป.). ขอบเขตและมาตรฐานการปฏิบัติการพยาบาลและการผดุงครรภ์. สืบค้นจาก https://www.tnmc.or.th'
    ],
    content: `
      <figure style="margin:0 0 18px;text-align:center">
        <img src="https://raw.githubusercontent.com/Kung54150/Med-LMS/main/c15-oab-poster.jpg"
             alt="โปสเตอร์ประชาสัมพันธ์การคัดกรองความเสี่ยงโรคอัลไซเมอร์ด้วยการตรวจเลือด OAB โรงพยาบาลเอกชัย ราคา 3,600 บาท"
             style="max-width:100%;height:auto;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.12)">
        <figcaption style="font-size:13px;color:#6b7280;margin-top:8px">
          ภาพที่ 1 สื่อประชาสัมพันธ์แพ็กเกจคัดกรองความเสี่ยงโรคอัลไซเมอร์ (OAB) ของโรงพยาบาลเอกชัย
        </figcaption>
      </figure>

      <p><strong>OAB (Oligomerized Amyloid Beta in Blood)</strong> คือการ<strong>ตรวจเลือด</strong>เพื่อดูระดับโปรตีน <strong>อะไมลอยด์เบต้าชนิดที่จับกันเป็นกลุ่ม (Oligomer)</strong> ซึ่งเป็นสารที่เกี่ยวข้องกับการเกิดโรคอัลไซเมอร์ จุดขายคือ <strong>เจาะเลือดครั้งเดียว ไม่ต้องสแกนสมอง</strong> และช่วย<strong>ประเมินความเสี่ยงได้ก่อนมีอาการ</strong> เพื่อให้ลูกค้าวางแผนดูแลสุขภาพสมองล่วงหน้า</p>

      <div style="background:#ecfdf5;border-left:4px solid #059669;padding:12px 14px;border-radius:8px;margin:16px 0">
        <strong>วัตถุประสงค์การเรียนรู้</strong> — เมื่อจบบทเรียนนี้ เจ้าหน้าที่สามารถ
        <ol style="margin:8px 0 0;padding-left:20px">
          <li>อธิบายได้ว่าการตรวจ OAB คืออะไร และเป็นการตรวจ "คัดกรองความเสี่ยง" ไม่ใช่การวินิจฉัยโรค</li>
          <li>คีย์รหัสแพ็กเกจและรหัสรายการปกติได้ถูกต้อง พร้อมแจ้งราคาและเงื่อนไขได้</li>
          <li>บอกกลุ่มที่ควรตรวจ ความแม่นยำ และระยะเวลารอผลได้</li>
          <li>รู้ขอบเขตว่าเรื่องใดตอบได้เอง และเรื่องใดต้องส่งต่อแพทย์</li>
        </ol>
      </div>

      <h4>1. แพ็กเกจและราคา</h4>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:460px;table-layout:fixed" border="1" cellpadding="8">
          <colgroup><col style="width:24%"><col><col style="width:26%"></colgroup>
          <tbody>
            <tr style="background:#eff6ff"><td><strong>ชื่อโปรแกรม</strong></td><td colspan="2">คัดกรองความเสี่ยงโรคอัลไซเมอร์ เพียงแค่ตรวจเลือด (Oligomerized Amyloid Beta in Blood : OAB)</td></tr>
            <tr style="background:#eff6ff">
              <th style="text-align:left">ประเภท</th>
              <th style="text-align:left">Code / รายการ</th>
              <th style="text-align:left">ราคา</th>
            </tr>
            <tr>
              <td><strong>Package</strong></td>
              <td>CHK1285 — แพ็กเกจตรวจคัดกรองความเสื่อมโรคอัลไซเมอร์ (OAB) 3,600฿</td>
              <td style="font-weight:bold;color:#b45309">3,600 บาทรวมอุปกรณ์<br><span style="font-weight:bold;color:#6b7280;font-size:13px">เริ่มใช้: 25&nbsp;ก.ย.&nbsp;2569<br>วันหมดอายุ Package:<br>31&nbsp;ธันวาคม&nbsp;2569</span></td>
            </tr>
            <tr style="background:#f9fafb">
              <td><strong>รายการปกติ</strong></td>
              <td>LS370 — Oligomerized amyloid beta in blood (N Health) (Out lab)</td>
              <td style="font-weight:bold;color:#b45309">ราคา 4,000 บาทไม่รวมอุปกรณ์</td>
            </tr>
            <tr style="background:#eff6ff"><td><strong>ราคานี้รวมอะไร</strong></td><td colspan="2">เป็นค่าตรวจเลือด <strong>ไม่รวมค่าแพทย์ และไม่รวมค่าบริการโรงพยาบาล</strong></td></tr>
            <tr><td><strong>วิธีตรวจ</strong></td><td colspan="2">เจาะเลือด ส่งตรวจห้องปฏิบัติการภายนอก (Out lab : N Health)</td></tr>
            <tr style="background:#eff6ff"><td><strong>ทราบผล</strong></td><td colspan="2">ภายใน <strong>20 วัน</strong></td></tr>
            <tr><td><strong>นัดหมาย/สอบถาม</strong></td><td colspan="2">คลินิกระบบประสาทและสมอง ชั้น 1 อาคาร A · โทร. 1715 ต่อ 1110, 1111</td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:13px;color:#6b7280">หมายเหตุ: ถ้าลูกค้าต้องการราคาแพ็กเกจ ให้คีย์ <strong>CHK1285</strong> เสมอ หากคีย์ LS370 จะเป็นการคิดราคาแบบรายการปกติ ไม่ใช่ราคาแพ็กเกจ</p>

      <h4>2. จุดเด่นที่ใช้ตอบลูกค้า</h4>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin:10px 0">
        <div style="flex:1 1 180px;background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:12px 14px;text-align:center">
          <div style="font-size:26px">📅</div>
          <div>รู้ความเสี่ยงล่วงหน้าได้ถึง</div>
          <div style="font-size:22px;font-weight:bold;color:#b45309">10 ปี</div>
          <div style="font-size:13px;color:#6b7280">ก่อนอาการจะปรากฏ</div>
        </div>
        <div style="flex:1 1 180px;background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:12px 14px;text-align:center">
          <div style="font-size:26px">🎯</div>
          <div>ผลมีความแม่นยำ</div>
          <div style="font-size:22px;font-weight:bold;color:#b45309">86 - 88%</div>
        </div>
        <div style="flex:1 1 180px;background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:12px 14px;text-align:center">
          <div style="font-size:26px">⏱️</div>
          <div>รู้ผลภายใน</div>
          <div style="font-size:22px;font-weight:bold;color:#b45309">20 วัน</div>
        </div>
      </div>
      <ul>
        <li><strong>เพียงแค่ตรวจเลือด</strong> ไม่ต้องทำ MRI หรือ PET scan สมอง</li>
        <li>ช่วย <strong>ชะลอความเสื่อม และวางแผนสุขภาพการดูแลล่วงหน้า</strong> เมื่อรู้ความเสี่ยงเร็ว</li>
      </ul>

      <h4>3. ใครบ้างที่ควรตรวจ</h4>
      <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:14px;margin:10px 0">
        <ul style="margin:0;padding-left:20px;line-height:1.85">
          <li>ผู้ที่มีอายุ <strong>40 ปีขึ้นไป</strong></li>
          <li>มี<strong>ประวัติคนในครอบครัวเป็นโรคอัลไซเมอร์</strong></li>
          <li><strong>หลงลืมบ่อย</strong></li>
          <li>มีโรคประจำตัว เช่น <strong>เบาหวาน ความดันโลหิตสูง ไขมันในเลือดสูง โรคสมองและหัวใจ</strong></li>
        </ul>
      </div>

      <h4>4. เข้าใจให้ถูก: "คัดกรองความเสี่ยง" ไม่ใช่ "วินิจฉัยโรค"</h4>
      <div style="background:#fffbeb;border-left:4px solid #d97706;padding:12px 14px;border-radius:8px;margin:14px 0">
        ผลตรวจ OAB บอก <strong>ระดับความเสี่ยง</strong> เท่านั้น
        <ul style="margin:8px 0 0;padding-left:20px">
          <li><strong>ผลเสี่ยงสูง ไม่ได้แปลว่าเป็นโรคอัลไซเมอร์แล้ว</strong> แพทย์อาจให้ตรวจประเมินเพิ่ม เช่น แบบทดสอบความจำ หรือภาพถ่ายสมอง</li>
          <li><strong>ผลเสี่ยงต่ำ ไม่ได้รับประกันว่าจะไม่เป็นโรคตลอดไป</strong> เพราะความแม่นยำอยู่ที่ 86-88% ไม่ใช่ 100%</li>
          <li>การแปลผลและวางแผนดูแลต่อ <strong>ต้องทำโดยแพทย์</strong> คลินิกระบบประสาทและสมอง</li>
        </ul>
      </div>
      <div style="background:#fef2f2;border-left:4px solid #dc2626;padding:12px 14px;border-radius:8px;margin:14px 0">
        🚨 ถ้าลูกค้าเล่าว่ามีอาการ <strong>เกิดขึ้นทันที</strong> เช่น พูดไม่ชัด ปากเบี้ยว แขนขาอ่อนแรงซีกเดียว สับสนเฉียบพลัน <strong>ไม่ใช่เวลาทำแพ็กเกจนี้</strong> ให้แนะนำมาห้องฉุกเฉินทันที หรือโทร 1669
      </div>

      <h4>5. การแปลผลค่า OAβ (Oligomeric Amyloid Beta)</h4>
      <p>ค่า OAβ วัด<strong>แนวโน้มการจับตัวเป็นกลุ่มก้อนของโปรตีนเบต้า-อะไมลอยด์ในพลาสมา</strong> ซึ่งเป็นกลไกสำคัญของการเกิดโรคอัลไซเมอร์ หน่วยที่ใช้คือ <strong>ng/mL</strong> จุดตัดมาตรฐานที่ใช้ในงานวิจัยคือ <strong>0.78 ng/mL</strong> ค่าที่สูงกว่าหรือเท่ากับจุดตัดนี้ถือว่าเป็นผลบวก</p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:460px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left;width:32%">ค่า OAβ</th><th style="text-align:left;width:22%">ผล</th><th style="text-align:left">ความหมาย</th></tr></thead>
          <tbody>
            <tr style="background:#f0fdf4"><td><strong>ต่ำกว่า 0.78 ng/mL</strong></td><td style="color:#166534;font-weight:bold">ความเสี่ยงต่ำ</td><td>ยังไม่พบแนวโน้มการสะสมอะไมลอยด์ที่ผิดปกติ</td></tr>
            <tr style="background:#fef2f2"><td><strong>ตั้งแต่ 0.78 ng/mL ขึ้นไป</strong></td><td style="color:#b91c1c;font-weight:bold">ผลบวก</td><td>มีแนวโน้มการสะสมอะไมลอยด์ในสมอง ควรตรวจเพิ่มเติม</td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:13.5px;color:#4b5563"><strong>หมายเหตุ:</strong> บางโรงพยาบาลหรือห้องแล็บแบ่งผลเป็น 3 ระดับ (เช่น ปกติ / ก้ำกึ่ง / เสี่ยงสูง) โดยมีช่วงก้ำกึ่งอยู่เหนือ 0.78 เล็กน้อย จึงควร<strong>ดูช่วงอ้างอิงที่พิมพ์มาในใบผล</strong>ประกอบด้วยทุกครั้ง</p>
      <div style="background:#fffbeb;border-left:4px solid #d97706;padding:12px 14px;border-radius:8px;margin:14px 0">
        ค่า OAβ เป็น<strong>การตรวจคัดกรอง ไม่ใช่การวินิจฉัยโรค</strong> — ผลบวกไม่ได้แปลว่าเป็นอัลไซเมอร์แน่นอน และผลลบก็ไม่ได้ตัดโรคออกได้ทั้งหมด
      </div>

      <p><strong>แนวทางหลังได้รับผล</strong></p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin:10px 0">
        <div style="flex:1 1 260px;background:#fef2f2;border:1px solid #fca5a5;border-radius:10px;padding:12px 14px">
          <strong style="color:#b91c1c">🔺 ผลสูงกว่าเกณฑ์ (≥ 0.78 ng/mL)</strong>
          <ul style="margin:8px 0 0;padding-left:20px">
            <li>พบ<strong>แพทย์ประสาทวิทยา</strong> เพื่อทำแบบทดสอบความจำ เช่น <strong>MoCA, MMSE</strong></li>
            <li>ตรวจ <strong>MRI สมอง</strong> และอาจพิจารณา <strong>amyloid PET</strong> เพื่อยืนยัน</li>
            <li>ตรวจหา<strong>สาเหตุอื่นที่ทำให้ความจำลดลงซึ่งรักษาได้</strong> เช่น ขาดวิตามิน B12 หรือไทรอยด์ผิดปกติ</li>
          </ul>
        </div>
        <div style="flex:1 1 260px;background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:12px 14px">
          <strong style="color:#166534">✅ ผลอยู่ในเกณฑ์ปกติ (&lt; 0.78 ng/mL)</strong>
          <ul style="margin:8px 0 0;padding-left:20px">
            <li>ยังควร<strong>ดูแลปัจจัยเสี่ยงที่ปรับได้</strong> ต่อเนื่อง</li>
            <li>ควบคุม<strong>ความดันโลหิต</strong> และ<strong>เบาหวาน</strong></li>
            <li><strong>นอนหลับให้เพียงพอ</strong> และ<strong>ออกกำลังกายสม่ำเสมอ</strong></li>
          </ul>
        </div>
      </div>
      <p style="background:#eff6ff;border-left:4px solid #2563eb;padding:10px 14px;border-radius:8px;font-size:14px">
        ความรู้เรื่องเกณฑ์นี้ใช้เพื่อให้เจ้าหน้าที่<strong>เข้าใจและอธิบายภาพรวม</strong>ได้ แต่<strong>ไม่แปลผลของลูกค้ารายบุคคลทางโทรศัพท์</strong> ให้นัดพบแพทย์เพื่ออธิบายผลเสมอ
      </p>

      <h4>6. คำถามที่พบบ่อย</h4>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:520px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left;width:36%">คำถามลูกค้า</th><th style="text-align:left">คำตอบที่ใช้ได้</th></tr></thead>
          <tbody>
            <tr><td>ตรวจอย่างไร เจ็บไหม</td><td>เป็นการ<strong>เจาะเลือด</strong>ตามปกติ ไม่ต้องสแกนสมอง</td></tr>
            <tr><td>นานไหมกว่าจะรู้ผล</td><td>ส่งตรวจห้องปฏิบัติการภายนอก <strong>รู้ผลภายใน 20 วัน</strong></td></tr>
            <tr><td>ราคา 3,600 บาท รวมหมดหรือยัง</td><td>เป็นค่าตรวจเลือด <strong>ยังไม่รวมค่าแพทย์และค่าบริการโรงพยาบาล</strong></td></tr>
            <tr><td>ต้องงดน้ำงดอาหารไหม</td><td>ให้ยืนยันการเตรียมตัวกับคลินิกระบบประสาทและสมองตอนนัดหมาย <strong>ไม่ตอบจากการคาดเดา</strong></td></tr>
            <tr><td>ผลออกมาเสี่ยงสูง แปลว่าเป็นอัลไซเมอร์ใช่ไหม</td><td><strong>ไม่ใช่</strong> เป็นการบอกความเสี่ยง ต้องให้แพทย์ประเมินเพิ่มเติม เช่น แบบทดสอบความจำ MRI สมอง และตรวจหาสาเหตุอื่นที่รักษาได้</td></tr>
            <tr><td>ผลปกติแล้ว ไม่ต้องดูแลอะไรต่อใช่ไหม</td><td>ผลปกติไม่ได้ตัดโรคออกทั้งหมด ยังควรดูแลความดัน เบาหวาน การนอน และออกกำลังกายสม่ำเสมอ</td></tr>
          </tbody>
        </table>
      </div>

      <h4>7. สรุปสำหรับรับสาย</h4>
      <ol>
        <li>ถามว่า <strong>อยู่ในกลุ่มที่ควรตรวจ</strong>หรือไม่ (อายุ 40+ / ประวัติครอบครัว / หลงลืมบ่อย / มีโรคประจำตัว)</li>
        <li>แจ้ง <strong>ราคาแพ็กเกจ 3,600 บาท</strong> (CHK1285) <strong>ไม่รวมค่าแพทย์และค่าบริการโรงพยาบาล</strong> ใช้ได้ถึง <strong>31 ธ.ค. 2569</strong></li>
        <li>แจ้งว่า <strong>รู้ผลภายใน 20 วัน</strong> ความแม่นยำ 86-88%</li>
        <li>ย้ำว่าเป็นการ <strong>คัดกรองความเสี่ยง</strong> แพทย์เป็นผู้แปลผล</li>
        <li>นัดหมายที่ <strong>คลินิกระบบประสาทและสมอง ชั้น 1 อาคาร A โทร. 1715 ต่อ 1110, 1111</strong></li>
      </ol>
      <div style="background:#eff6ff;border-left:4px solid #2563eb;padding:12px 14px;border-radius:8px;margin:14px 0">
        <strong>ขอบเขตของเจ้าหน้าที่</strong> — ให้ข้อมูลได้เฉพาะ<strong>ราคา ขั้นตอน กลุ่มที่ควรตรวจ และการนัดหมาย</strong> ส่วนการแปลผลตรวจ การบอกว่าลูกค้าเป็นโรคหรือไม่ หรือต้องกินยาอะไร <strong>ให้ส่งต่อแพทย์เป็นผู้ให้ข้อมูล</strong>
      </div>

      <p style="color:#6b7280;font-size:13px;margin-top:14px">ราคาและเงื่อนไขโปรแกรมอาจเปลี่ยนแปลงได้ กรุณายืนยันข้อมูลล่าสุดกับคลินิกระบบประสาทและสมองก่อนให้ข้อมูลลูกค้าเสมอ เนื้อหานี้จัดทำเพื่อการอบรมภายในเท่านั้น</p>
    `,
    quiz: [
      { q: 'ลูกค้าต้องการตรวจคัดกรองความเสี่ยงโรคอัลไซเมอร์ในราคาแพ็กเกจ 3,600 บาท ต้องคีย์ Code ใด',
        options: ['LS370', 'CHK1285', 'CHK1184', 'CHK1165-1'], answer: 1 },

      { q: 'ราคาแพ็กเกจ OAB 3,600 บาท รวมค่าใช้จ่ายใดบ้าง',
        options: ['รวมค่าแพทย์และค่าบริการโรงพยาบาลแล้วทั้งหมด', 'รวมค่าแพทย์ แต่ไม่รวมค่าบริการโรงพยาบาล', 'เป็นค่าตรวจเลือด ไม่รวมค่าแพทย์และค่าบริการโรงพยาบาล', 'รวมค่าบริการโรงพยาบาล แต่ไม่รวมค่าแพทย์'], answer: 2 },

      { q: 'ข้อใด "ไม่ใช่" กลุ่มที่ควรตรวจตามสื่อประชาสัมพันธ์',
        options: ['อายุ 40 ปีขึ้นไป', 'มีประวัติคนในครอบครัวเป็นโรคอัลไซเมอร์', 'มีโรคเบาหวาน ความดันโลหิตสูง ไขมันในเลือดสูง', 'ผู้ที่มีอาการพูดไม่ชัด แขนขาอ่อนแรงซีกเดียวที่เพิ่งเกิดขึ้นทันที'], answer: 3 },

      { q: 'ข้อใดกล่าวถึงจุดเด่นของการตรวจ OAB ได้ถูกต้อง',
        options: ['รู้ความเสี่ยงล่วงหน้าได้ถึง 10 ปี ความแม่นยำ 86-88% รู้ผลภายใน 20 วัน', 'รู้ความเสี่ยงล่วงหน้า 1 ปี ความแม่นยำ 100% รู้ผลใน 1 วัน', 'รู้ความเสี่ยงล่วงหน้า 5 ปี ความแม่นยำ 70% รู้ผลใน 7 วัน', 'วินิจฉัยโรคอัลไซเมอร์ได้แน่นอน รู้ผลภายใน 20 วัน'], answer: 0 },

      { q: 'ลูกค้าโทรมาถามว่า "ผลตรวจ OAB ออกมาเสี่ยงสูง แปลว่าเป็นอัลไซเมอร์แล้วใช่ไหม" ควรตอบอย่างไร',
        options: ['ใช่ ผลเสี่ยงสูงคือเป็นโรคแล้ว', 'เป็นการตรวจคัดกรองความเสี่ยง ยังไม่ใช่การวินิจฉัย แนะนำพบแพทย์คลินิกระบบประสาทและสมองเพื่อประเมินเพิ่มเติม', 'ให้ตรวจซ้ำทันทีโดยไม่ต้องพบแพทย์', 'แนะนำให้เริ่มกินยาบำรุงสมองเองได้เลย'], answer: 1 },
    ]
  },


    {
    id: 'c14',
    title: 'วัคซีนไข้หวัดใหญ่ชนิดพ่นจมูก (FluMist) ปี 2026-2027',
    desc: 'วัคซีนไข้หวัดใหญ่แบบไม่ต้องฉีด ใครพ่นได้ ใครห้ามพ่น ต่างจากแบบฉีดอย่างไร พร้อมราคา ระยะเวลาโปรโมชัน และคำตอบที่ใช้รับสายลูกค้า',
    thumbnail: 'https://raw.github.com/Kung54150/Med-LMS/main/Flumist.jpg',
    category: 'Package/Promotion',
    type: 'article',
    publishAt: '2026-09-24 00:00',
    reference: [
      'โรงพยาบาลเอกชัย. (2569). วัคซีนป้องกันไข้หวัดใหญ่ ชนิดพ่นจมูก ปี 2026-2027 [สื่อประชาสัมพันธ์].',
      'ศูนย์อายุรกรรม โรงพยาบาลเอกชัย. (2569). ข้อบ่งใช้และข้อห้ามของวัคซีนไข้หวัดใหญ่ชนิดพ่นจมูก [เอกสารภายใน].',
      'สภาการพยาบาล. (ม.ป.ป.). ขอบเขตและมาตรฐานการปฏิบัติการพยาบาลและการผดุงครรภ์. สืบค้นจาก https://www.tnmc.or.th'
    ],
    content: `
      <figure style="margin:0 0 18px;text-align:center">
        <img src="https://raw.github.com/Kung54150/Med-LMS/main/Flumist.jpg"
             alt="โปสเตอร์ประชาสัมพันธ์วัคซีนป้องกันไข้หวัดใหญ่ชนิดพ่นจมูก ปี 2026-2027 โรงพยาบาลเอกชัย ราคา 1,600 บาท"
             style="max-width:100%;height:auto;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.12)">
        <figcaption style="font-size:13px;color:#6b7280;margin-top:8px">
          ภาพที่ 1 สื่อประชาสัมพันธ์วัคซีนไข้หวัดใหญ่ชนิดพ่นจมูก ปี 2026-2027 ของโรงพยาบาลเอกชัย
        </figcaption>
      </figure>

      <p><strong>วัคซีนไข้หวัดใหญ่ชนิดพ่นจมูก (FluMist / LAIV)</strong> เป็นวัคซีนทางเลือกที่<strong>พ่นละอองเข้าโพรงจมูกแทนการฉีดเข้ากล้ามเนื้อ</strong> จุดขายคือ <strong>ไม่ต้องใช้เข็ม</strong> จึงเหมาะกับเด็กและผู้ที่กลัวเข็ม แต่มี<strong>ข้อจำกัดเรื่องอายุและสุขภาพ</strong> ที่เจ้าหน้าที่ต้องคัดกรองให้ถูกตั้งแต่รับสาย</p>

      <div style="background:#eff6ff;border-left:4px solid #2563eb;padding:12px 14px;border-radius:8px;margin:16px 0">
        <strong>วัตถุประสงค์การเรียนรู้</strong> — เมื่อจบบทเรียนนี้ เจ้าหน้าที่สามารถ
        <ol style="margin:8px 0 0;padding-left:20px">
          <li>อธิบายความต่างระหว่างวัคซีนแบบพ่นจมูกกับแบบฉีดได้</li>
          <li>คัดกรองผู้ที่พ่นได้และผู้ที่ห้ามพ่น พร้อมบอกเหตุผลได้</li>
          <li>ให้ข้อมูลราคา ระยะเวลาโปรโมชัน และเงื่อนไขของแพ็กเกจได้ถูกต้อง</li>
          <li>ตอบคำถามที่พบบ่อยได้ และรู้ว่าเรื่องใดต้องส่งต่อให้แพทย์</li>
        </ol>
      </div>

      <h4>1. แพ็กเกจและราคา</h4>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:460px;table-layout:fixed" border="1" cellpadding="8">
          <colgroup><col style="width:26%"><col><col style="width:26%"></colgroup>
          <tbody>
            <tr style="background:#eff6ff"><td><strong>ชื่อโปรแกรม</strong></td><td colspan="2">วัคซีนป้องกันไข้หวัดใหญ่ ชนิดพ่นจมูก ปี 2026-2027 (FluMist / LAIV)</td></tr>
            <tr style="background:#eff6ff">
              <th style="text-align:left">ประเภท</th>
              <th style="text-align:left">Code / รายการ</th>
              <th style="text-align:left">ราคา</th>
            </tr>
            <tr>
              <td><strong>ราคาโปรโมชัน</strong></td>
              <td>CHK1165-1 : โปรแกรมไข้หวัดใหญ่แบบพ่นจมูก</td>
              <td style="font-weight:bold;color:#b45309">1,600 บาท<br><span style="font-weight:bold;color:#6b7280;font-size:13px">ระยะเวลาโปรโมชัน:<br>1&nbsp;เม.ย.&nbsp;2569 - 4&nbsp;ม.ค.&nbsp;2570</span></td>
            </tr>
            <tr style="background:#f9fafb">
              <td><strong>ราคาปกติ</strong></td>
              <td>CHK : Flumist nasal spray (Influenza vaccine)</td>
              <td style="font-weight:bold;color:#b45309">1,800 บาท</td>
            </tr>
            <tr style="background:#eff6ff"><td><strong>ราคานี้รวมอะไร</strong></td><td colspan="2">รวมค่าบริการโรงพยาบาลแล้ว <strong>แต่ไม่รวมค่าแพทย์</strong></td></tr>
            <tr><td><strong>อายุที่พ่นได้</strong></td><td colspan="2"><strong>2 - 49 ปี</strong> · กรณี<strong>อายุต่ำกว่า 7 ปี ควรพบแพทย์</strong>ก่อน</td></tr>
            <tr style="background:#eff6ff"><td><strong>จำนวนครั้ง</strong></td><td colspan="2">พ่นปีละ 1 ครั้ง พ่นเข้าโพรงจมูกทั้ง 2 ข้าง</td></tr>
            <tr><td><strong>สายพันธุ์ที่ครอบคลุม</strong></td><td colspan="2">3 สายพันธุ์ ปี 2026-2027 · ชนิด A 2 สายพันธุ์ (A/Missouri และ A/Darwin) · ชนิด B 1 สายพันธุ์ (B/Tokyo)</td></tr>
            <tr style="background:#eff6ff"><td><strong>นัดหมาย/สอบถาม</strong></td><td colspan="2">โทร. (034) 417-999 · สายด่วน 1715</td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:13px;color:#6b7280">หมายเหตุ: รหัส Code ของรายการนี้จะเพิ่มเติมภายหลัง เมื่อได้รับข้อมูลจากศูนย์ ให้ยืนยันราคาและเงื่อนไขกับจุดนัดหมายอีกครั้งก่อนแจ้งลูกค้า</p>

      <h4>2. จุดเด่นที่ใช้ตอบลูกค้า</h4>
      <ul>
        <li><strong>ไม่ต้องใช้เข็ม</strong> เหมาะกับเด็กและผู้ที่กลัวเข็ม</li>
        <li><strong>ภูมิขึ้นสูง ป้องกันได้ถึง 88%</strong> (ตามข้อมูลสื่อประชาสัมพันธ์ของโรงพยาบาล)</li>
        <li><strong>ภูมิอยู่นานประมาณ 12 เดือน</strong></li>
        <li><strong>ภูมิขึ้นเร็ว ประมาณ 3-5 วันหลังพ่น</strong> เร็วกว่าแบบฉีดที่ใช้เวลาราว 2 สัปดาห์</li>
        <li><strong>ลดการนอนโรงพยาบาลได้ 63%</strong></li>
        <li><strong>สร้างภูมิที่เยื่อบุจมูก</strong> ซึ่งเป็นด่านแรกที่ไวรัสเข้าสู่ร่างกาย จึงลดการติดเชื้อและการแพร่เชื้อได้ดี โดยเฉพาะในเด็กและวัยรุ่น</li>
      </ul>

      <h4>3. ใครพ่นได้ ใครห้ามพ่น</h4>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin:10px 0">
        <div style="flex:1 1 260px;background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:12px 14px">
          <strong style="color:#166534">✅ พ่นได้</strong>
          <ul style="margin:8px 0 0;padding-left:20px">
            <li>อายุ <strong>2 ปี ถึง 49 ปี</strong></li>
            <li>สุขภาพแข็งแรงดี</li>
            <li>อายุต่ำกว่า 7 ปี พ่นได้ แต่<strong>ควรพบแพทย์ก่อน</strong></li>
          </ul>
        </div>
        <div style="flex:1 1 260px;background:#fef2f2;border:1px solid #fca5a5;border-radius:10px;padding:12px 14px">
          <strong style="color:#b91c1c">❌ ห้ามพ่น (ให้แนะนำแบบฉีดแทน)</strong>
          <ul style="margin:8px 0 0;padding-left:20px">
            <li>เด็ก<strong>อายุต่ำกว่า 2 ปี</strong></li>
            <li>ผู้ที่<strong>อายุ 50 ปีขึ้นไป</strong></li>
            <li><strong>หญิงตั้งครรภ์</strong></li>
            <li>ผู้ที่มี<strong>ภาวะภูมิคุ้มกันบกพร่อง</strong></li>
          </ul>
        </div>
      </div>
      <div style="background:#fffbeb;border-left:4px solid #d97706;padding:12px 14px;border-radius:8px;margin:14px 0">
        <strong>ทำไมจึงห้ามในกลุ่มนี้</strong> — เพราะวัคซีนพ่นจมูกผลิตจาก <strong>เชื้อเป็นอ่อนฤทธิ์ (Live Attenuated Virus)</strong> ต่างจากแบบฉีดที่เป็น<strong>เชื้อตาย</strong> แม้ไวรัสจะถูกทำให้อ่อนฤทธิ์จนไม่เป็นอันตรายต่อคนสุขภาพดี แต่ยัง<strong>แบ่งตัวในเยื่อบุจมูกได้</strong> ร่างกายจึงต้องใช้ระบบภูมิคุ้มกันควบคุมและสร้างภูมิขึ้นมา กลุ่มที่ภูมิคุ้มกันไม่พร้อมจึงไม่เหมาะ<br>
        👉 กลุ่มที่เป็นข้อห้ามเหล่านี้ <strong>ฉีดวัคซีนแบบเชื้อตายได้ตามปกติ</strong> ให้แนะนำเปลี่ยนเป็นแบบฉีดแทน
      </div>

      <h4>4. ตารางเปรียบเทียบ แบบพ่นจมูก กับ แบบฉีด</h4>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:560px" border="1" cellpadding="8">
          <thead style="background:#eff6ff">
            <tr><th style="width:24%">หัวข้อเปรียบเทียบ</th><th>แบบพ่นจมูก (LAIV)</th><th>แบบฉีดเข้ากล้ามเนื้อ (IIV)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>ประเภทของวัคซีน</strong></td><td>เชื้อเป็นอ่อนฤทธิ์ (Live Attenuated)</td><td>เชื้อตาย (Inactivated / ชิ้นส่วนไวรัส)</td></tr>
            <tr><td><strong>กลุ่มอายุที่รองรับ</strong></td><td>2 ปี ถึง 49 ปี เท่านั้น</td><td>6 เดือนขึ้นไป จนถึงผู้สูงอายุ ไม่จำกัดอายุบน</td></tr>
            <tr><td><strong>หญิงตั้งครรภ์</strong></td><td>❌ ห้ามใช้</td><td>ใช้ได้ปลอดภัย (แนะนำให้ฉีดเพื่อส่งภูมิให้ลูก)</td></tr>
            <tr><td><strong>ผู้มีภูมิคุ้มกันบกพร่อง</strong></td><td>❌ ห้ามใช้</td><td>ใช้ได้ปลอดภัย</td></tr>
            <tr><td><strong>วิธีการให้วัคซีน</strong></td><td>พ่นละอองเข้าโพรงจมูกทั้ง 2 ข้าง</td><td>ฉีดเข้ากล้ามเนื้อ (ต้นแขน หรือต้นขาในเด็กเล็ก)</td></tr>
            <tr><td><strong>ความรู้สึกขณะรับ</strong></td><td>ไม่เจ็บ ไม่ใช้เข็ม แต่อาจจั๊กจี้ในจมูก</td><td>เจ็บเล็กน้อยตอนเดินยา และอาจระบมแผล</td></tr>
            <tr><td><strong>ความเร็วในการสร้างภูมิ</strong></td><td>ขึ้นเร็ว ประมาณ 3-5 วันหลังพ่น</td><td>ประมาณ 10-14 วัน (2 สัปดาห์)</td></tr>
            <tr><td><strong>กลไกและจุดสร้างภูมิ</strong></td><td>สร้างภูมิที่เยื่อบุจมูก (ด่านแรกที่ไวรัสเข้า) และในเลือด</td><td>สร้างภูมิในระบบกระแสเลือดเป็นหลัก</td></tr>
            <tr><td><strong>จุดเด่นในการป้องกัน</strong></td><td>ลดการติดเชื้อและการแพร่เชื้อได้ดี โดยเฉพาะในเด็กและวัยรุ่น</td><td>ลดความรุนแรงของโรค ภาวะแทรกซ้อน และการนอนโรงพยาบาล</td></tr>
            <tr><td><strong>ระยะเวลาคงอยู่ของภูมิ</strong></td><td>ค่อนข้างคงที่ ประมาณ 6-12 เดือน</td><td>ค่อย ๆ ลดลงหลังฉีดประมาณ 4-6 เดือน</td></tr>
            <tr><td><strong>ผลข้างเคียงส่วนใหญ่</strong></td><td>คัดจมูก น้ำมูกไหล ไอ ระคายคอ ไข้ต่ำ ๆ</td><td>ปวด บวม แดง บริเวณที่ฉีด ไข้ต่ำ ๆ ปวดเมื่อยตัว</td></tr>
          </tbody>
        </table>
      </div>

      <h4>5. ผลข้างเคียงและคำแนะนำหลังพ่น</h4>
      <p>อาการที่พบได้คือ <strong>คัดจมูก น้ำมูกไหล ไอ ระคายคอ หรือมีไข้ต่ำ ๆ</strong> ส่วนใหญ่เป็นเล็กน้อยและ<strong>หายได้เอง</strong> ให้ดื่มน้ำมาก ๆ พักผ่อนให้เพียงพอ</p>
      <div style="background:#fef2f2;border-left:4px solid #dc2626;padding:12px 14px;border-radius:8px;margin:14px 0">
        🚨 หากมีอาการผิดปกติรุนแรง เช่น <strong>หายใจลำบาก หน้าบวม ปากบวม ผื่นลมพิษทั้งตัว หน้ามืดจะเป็นลม</strong> หรือไข้สูงไม่ลด ให้<strong>มาพบแพทย์ทันที</strong>
      </div>

      <h4>6. สรุปสำหรับรับสาย</h4>
      <ol>
        <li>ถาม <strong>อายุ</strong> ก่อนเสมอ — ต่ำกว่า 2 ปี หรือ 50 ปีขึ้นไป พ่นไม่ได้ ให้เสนอแบบฉีด</li>
        <li>ถามว่า <strong>ตั้งครรภ์หรือมีโรคที่ทำให้ภูมิคุ้มกันบกพร่องหรือไม่</strong> ถ้ามี ให้เสนอแบบฉีด</li>
        <li>แจ้ง <strong>ราคา 1,600 บาท</strong> (ปกติ 1,800 บาท) รวมค่าบริการโรงพยาบาล <strong>ไม่รวมค่าแพทย์</strong></li>
        <li>แจ้ง <strong>ระยะเวลาโปรโมชัน 1 เม.ย. 2569 - 4 ม.ค. 2570</strong></li>
        <li>เด็ก<strong>อายุต่ำกว่า 7 ปี แนะนำให้พบแพทย์ก่อน</strong></li>
      </ol>
      <div style="background:#eff6ff;border-left:4px solid #2563eb;padding:12px 14px;border-radius:8px;margin:14px 0">
        <strong>ขอบเขตของเจ้าหน้าที่</strong> — ให้ข้อมูลได้เฉพาะ<strong>ราคา ขั้นตอน และการนัดหมาย</strong> ส่วนคำถามว่า "ผู้ป่วยโรคประจำตัวนี้พ่นได้ไหม" "กินยานี้อยู่พ่นได้หรือไม่" หรือการเลือกวัคซีนให้ผู้ป่วยเฉพาะราย <strong>ให้ประสานแพทย์เป็นผู้ตัดสิน</strong> ไม่ตอบเองและไม่คาดเดา
      </div>
`,
    quiz: [
      { q: 'วัคซีนไข้หวัดใหญ่ชนิดพ่นจมูก (LAIV) ผลิตจากอะไร',
        options: ['เชื้อเป็นอ่อนฤทธิ์ (Live Attenuated Virus)', 'เชื้อตาย (Inactivated Virus)', 'สารเคมีสังเคราะห์ที่ไม่มีส่วนของไวรัส'], answer: 0 },
      { q: 'ช่วงอายุที่พ่นวัคซีนชนิดนี้ได้คือข้อใด',
        options: ['6 เดือน ถึง 18 ปี', '2 ปี ถึง 49 ปี', 'ทุกช่วงอายุ ไม่มีข้อจำกัด'], answer: 1 },
      { q: 'ลูกค้าตั้งครรภ์ 5 เดือน โทรมาขอพ่นวัคซีนชนิดนี้ ควรตอบอย่างไร',
        options: ['พ่นได้ตามปกติ ไม่มีข้อห้าม', 'พ่นได้ถ้าอายุครรภ์เกิน 3 เดือน', 'หญิงตั้งครรภ์เป็นข้อห้ามของชนิดพ่นจมูก ให้แนะนำวัคซีนแบบฉีดแทน'], answer: 2 },
      { q: 'เหตุผลหลักที่ห้ามใช้วัคซีนพ่นจมูกในผู้มีภาวะภูมิคุ้มกันบกพร่องคือข้อใด',
        options: ['เพราะเป็นเชื้อเป็นอ่อนฤทธิ์ที่ยังแบ่งตัวในเยื่อบุจมูกได้ ร่างกายต้องใช้ภูมิคุ้มกันควบคุม', 'เพราะยาพ่นมีความเข้มข้นสูงเกินไป', 'เพราะผู้ป่วยกลุ่มนี้ดูดซึมยาทางจมูกไม่ได้'], answer: 0 },
      { q: 'ราคาโปรโมชันของวัคซีนไข้หวัดใหญ่ชนิดพ่นจมูก ปี 2026-2027 คือเท่าใด',
        options: ['1,600 บาท', '1,800 บาท', '3,900 บาท'], answer: 0 },
      { q: 'ราคาที่แจ้งลูกค้ารวมค่าอะไรบ้าง',
        options: ['รวมค่าบริการโรงพยาบาลและค่าแพทย์แล้วทั้งหมด', 'รวมค่าบริการโรงพยาบาล แต่ไม่รวมค่าแพทย์', 'เป็นค่ายาอย่างเดียว ไม่รวมค่าบริการใด ๆ'], answer: 1 },
      { q: 'ระยะเวลาโปรโมชันของแพ็กเกจนี้คือช่วงใด',
        options: ['1 เม.ย. 2569 ถึง 4 ม.ค. 2570', '1 ม.ค. 2569 ถึง 31 ธ.ค. 2569', 'ไม่มีกำหนดสิ้นสุด'], answer: 0 },
      { q: 'ความเร็วในการสร้างภูมิคุ้มกันของแบบพ่นจมูกเทียบกับแบบฉีด เป็นอย่างไร',
        options: ['พ่นจมูกขึ้นเร็วกว่า ประมาณ 3-5 วัน ส่วนแบบฉีดใช้เวลาราว 2 สัปดาห์', 'ทั้งสองแบบขึ้นพร้อมกันคือ 1 เดือน', 'แบบฉีดขึ้นเร็วกว่าคือ 1-2 วัน'], answer: 0 },
      { q: 'ลูกค้าถามว่าหลังพ่นแล้วมีน้ำมูกไหลและคัดจมูกเล็กน้อย ควรตอบอย่างไร',
        options: ['เป็นผลข้างเคียงที่พบได้ ส่วนใหญ่ไม่รุนแรงและหายได้เอง แต่ถ้ามีอาการรุนแรง เช่น หายใจลำบากหรือหน้าบวม ให้มาพบแพทย์ทันที', 'เป็นอาการแพ้รุนแรง ให้หยุดใช้วัคซีนตลอดชีวิต', 'เป็นสัญญาณว่าวัคซีนไม่ได้ผล ต้องพ่นซ้ำทันที'], answer: 0 },
      { q: 'ผู้ปกครองพาเด็กอายุ 5 ปี มาขอพ่นวัคซีน เจ้าหน้าที่ควรปฏิบัติอย่างไร',
        options: ['ปฏิเสธเพราะอายุน้อยเกินไป', 'พ่นได้เพราะอยู่ในช่วง 2-49 ปี แต่เด็กอายุต่ำกว่า 7 ปีควรพบแพทย์ก่อน', 'พ่นได้เลยโดยไม่ต้องพบแพทย์ เพราะราคารวมค่าแพทย์แล้ว'], answer: 1 },
    ]
  },


      {
    id: 'c13',
    title: 'ใบรับรองแพทย์: การประเมินสติสัมปชัญญะเพื่อทำนิติกรรม และการส่งต่อกรณีขอใบรับรองความพิการ',
    desc: 'ลูกค้าขอใบรับรองแพทย์เพื่อไปธนาคาร ที่ดิน หรือมอบอำนาจ ต้องส่งแผนกไหน ขั้นตอนมีกี่กรณี ราคาเท่าไร และใบรับรองมีอายุนานแค่ไหน พร้อมตารางส่งต่อกรณีขอใบรับรองความพิการ',
    thumbnail: 'https://raw.githubusercontent.com/Kung54150/Med-LMS/main/c13-med-cert-promo_1.jpg',
    category: 'Package/Promotion',
    type: 'article',
    publishAt: '2026-09-01 08:00',
    reference: [
      'โรงพยาบาลเอกชัย. (2569). การขอใบรับรองแพทย์เพื่อประเมินสติสัมปชัญญะและความสามารถในการทำนิติกรรม/พินัยกรรม [สื่อประชาสัมพันธ์].',
      'ศูนย์อายุรกรรม โรงพยาบาลเอกชัย. (2569). แนวทางการส่งต่อผู้รับบริการที่ขอใบรับรองแพทย์ [เอกสารภายใน].',
      'ประมวลกฎหมายแพ่งและพาณิชย์ บรรพ 1 ลักษณะ 2 ว่าด้วยความสามารถของบุคคล (คนไร้ความสามารถและคนเสมือนไร้ความสามารถ).'
    ],
    content: `
      <figure style="margin:0 0 18px;text-align:center">
        <img src="https://raw.githubusercontent.com/Kung54150/Med-LMS/main/c13-med-cert-promo_1.jpg"
             alt="อินโฟกราฟิกขั้นตอนการขอใบรับรองแพทย์เพื่อประเมินสติสัมปชัญญะและความสามารถในการทำนิติกรรม โรงพยาบาลเอกชัย"
             style="max-width:100%;height:auto;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.12)">
        <figcaption style="font-size:13px;color:#6b7280;margin-top:8px">
          ภาพที่ 1 สื่อประชาสัมพันธ์ขั้นตอนการขอใบรับรองแพทย์เพื่อประเมินสติสัมปชัญญะ ของโรงพยาบาลเอกชัย
        </figcaption>
      </figure>

      <p>ลูกค้าและญาติติดต่อเข้ามาขอ <strong>ใบรับรองแพทย์</strong> ด้วยเหตุผลหลายแบบ ซึ่ง <strong>แต่ละแบบต้องส่งคนละแผนก</strong> หากส่งผิดแผนก ผู้ป่วยต้องเสียเวลาเดินทางซ้ำและเสียค่าใช้จ่ายเพิ่ม บทเรียนนี้จึงสรุปให้เจ้าหน้าที่แยกได้ตั้งแต่รับสายว่า <em>ลูกค้าต้องการอะไร และต้องส่งไปที่ไหน</em></p>

      <div style="background:#ecfdf5;border-left:4px solid #059669;padding:12px 14px;border-radius:8px;margin:16px 0">
        <strong>วัตถุประสงค์การเรียนรู้</strong> — เมื่อจบบทเรียนนี้ เจ้าหน้าที่สามารถ
        <ol style="margin:8px 0 0;padding-left:20px">
          <li>แยกได้ว่าใบรับรองแพทย์ที่ลูกค้าขอเป็นแบบใด และส่งต่อแผนกได้ถูกต้อง</li>
          <li>อธิบายขั้นตอนการขอใบรับรองสติสัมปชัญญะเพื่อทำนิติกรรมได้ครบ 3 กรณี</li>
          <li>ให้ข้อมูลเรื่องราคาโดยประมาณ อายุของใบรับรอง และหน่วยงานที่ใช้ยื่นได้</li>
          <li>ตอบญาติได้อย่างเหมาะสมเมื่อผู้ป่วยมีภาวะสมองเสื่อมจนอาจทำนิติกรรมเองไม่ได้</li>
        </ol>
      </div>

      <h4>1. แยกให้ออกก่อน: ลูกค้าขอใบรับรองแบบไหน</h4>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:520px" border="1" cellpadding="8">
          <thead style="background:#dcfce7">
            <tr><th style="width:38%">ลูกค้าต้องการใบรับรองเพื่อ</th><th style="width:32%">ส่งแผนก</th><th>หมายเหตุ</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>รับรองสติสัมปชัญญะ</strong> เพื่อไปทำนิติกรรม/ธุรกรรม เช่น ธนาคาร ที่ดิน การมอบอำนาจ พินัยกรรม</td>
              <td><strong>อายุรกรรม</strong><br>อาคาร A ชั้น 1<br>โทร. 1715 ต่อ 1110, 1111</td>
              <td>เป็นเนื้อหาหลักของบทเรียนนี้ (ข้อ 2 เป็นต้นไป)</td>
            </tr>
            <tr>
              <td>รับรอง <strong>ภาวะทุพพลภาพ/ความพิการ</strong> ด้าน <strong>หู ตา</strong></td>
              <td>ศูนย์ หู คอ จมูก</td>
              <td rowspan="4">ส่งตามอวัยวะหรือระบบที่ผู้ป่วยมีความพิการ เพื่อให้แพทย์เฉพาะทางเป็นผู้ประเมินและออกเอกสารแจ้งความพิการ</td>
            </tr>
            <tr>
              <td>ความพิการที่ <strong>นิ้ว แขน ขา</strong> (กระดูกและข้อ)</td>
              <td>ศัลยกรรมกระดูก</td>
            </tr>
            <tr>
              <td><strong>แขนขาอ่อนแรงจากอัมพาต อัมพฤกษ์</strong></td>
              <td>เวชศาสตร์ฟื้นฟู</td>
            </tr>
            <tr>
              <td>ความพิการหรือปัญหา <strong>ด้านจิตเวช</strong></td>
              <td>จิตเวชเด็ก หรือจิตเวชผู้ใหญ่ (ตามอายุผู้ป่วย)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>2. ขั้นตอนการขอใบรับรองสติสัมปชัญญะ (3 กรณี)</h4>

      <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:12px 14px;margin:12px 0">
        <strong style="color:#166534">กรณีที่ 1 — ผู้ป่วยมีโรคทางสมองหรือระบบประสาท</strong>
        <p style="margin:6px 0 0">นัดผู้ป่วยมาพบ <strong>แพทย์ระบบประสาท</strong> เพื่อตรวจประเมินระบบสมอง คัดกรองภาวะสมองเสื่อม โดยใช้แบบทดสอบ <strong>MOCA test</strong> ดูว่าผู้ป่วยยัง <strong>รับรู้และเข้าใจ</strong> สิ่งที่กำลังจะทำหรือไม่</p>
      </div>

      <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:12px 14px;margin:12px 0">
        <strong style="color:#166534">กรณีที่ 2 — ผู้ป่วยมีประวัติทางจิตเวช หรือพฤติกรรมแปรปรวน</strong>
        <p style="margin:6px 0 0">นัดผู้ป่วยพบ <strong>จิตแพทย์</strong> เพื่อประเมินภาวะทางจิต และออกใบรับรองแพทย์</p>
      </div>

      <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:12px 14px;margin:12px 0">
        <strong style="color:#166534">กรณีที่ 3 — ต้องใช้ใบรับรองเพื่อขึ้นศาล หรือผู้ป่วยมีภาวะสมองเสื่อมจริงและไม่มีทางหายเป็นปกติ</strong>
        <p style="margin:6px 0 0">เมื่อได้ใบประเมินจากแพทย์ระบบประสาทหรือจิตแพทย์แล้ว ให้นัดผู้ป่วยมาพบ <strong>แพทย์นิติเวช</strong> เพื่อให้แพทย์นิติเวชเป็นผู้ออกใบรับรองแพทย์</p>
        <p style="margin:6px 0 0;font-size:13.5px;color:#4b5563">ลำดับ: ใบประเมินจากแพทย์ระบบประสาท/จิตแพทย์ &#8594; นัดพบแพทย์นิติเวช &#8594; ใบรับรองแพทย์เพื่อใช้ขึ้นศาล</p>
      </div>

      <h4>3. ใบรับรองที่ได้ และการนำไปใช้</h4>
      <ul>
        <li>ใบรับรองจะระบุว่า <strong>"ผู้ป่วยมีสติสัมปชัญญะสมบูรณ์ดี"</strong></li>
        <li>ยื่นต่อหน่วยงานที่จะไปทำธุรกรรม เช่น <strong>ธนาคาร สำนักงานที่ดิน หรือใช้ประกอบการมอบอำนาจ</strong></li>
        <li><strong>ใบรับรองแพทย์มีอายุไม่เกิน 1 เดือน</strong> จึงควรแนะนำให้ผู้ป่วยมาตรวจในช่วงใกล้วันที่จะใช้งานจริง</li>
      </ul>

      <h4>4. ราคาตรวจประเมินเพื่อออกใบรับรองแพทย์ (โดยประมาณ)</h4>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:420px" border="1" cellpadding="8">
          <thead style="background:#dcfce7"><tr><th>รายการ</th><th style="width:38%">ราคาโดยประมาณ</th></tr></thead>
          <tbody>
            <tr><td>ตรวจประเมินเพื่อออกใบรับรองแพทย์ ภาวะสมองเสื่อม</td><td>2,000 - 3,000 บาท</td></tr>
            <tr><td>ประเมินภาวะทางจิต โดยจิตแพทย์</td><td>3,000 - 4,000 บาท</td></tr>
            <tr><td>ประเมินโดยนักจิตวิทยา กรณีจิตแพทย์ปรึกษา</td><td>1,500 - 2,000 บาท</td></tr>
            <tr><td>ออกใบรับรองแพทย์โดยแพทย์นิติเวช</td><td>ประมาณ 7,500 บาท</td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:13px;color:#6b7280">ราคาเป็นราคาโดยประมาณ ใช้เพื่อให้ข้อมูลเบื้องต้นเท่านั้น ค่าใช้จ่ายจริงขึ้นกับการตรวจที่แพทย์สั่งเพิ่ม เช่น การตรวจทางห้องปฏิบัติการหรือภาพถ่ายทางรังสี</p>

      <h4>5. เมื่อผู้ป่วยอาจทำนิติกรรมเองไม่ได้</h4>
      <p>ถ้าผลการประเมินพบว่าผู้ป่วย<strong>มีภาวะสมองเสื่อมจริง</strong> หรือไม่สามารถรับรู้และเข้าใจสิ่งที่จะทำได้ แพทย์จะ<strong>ออกใบรับรองว่ามีสติสัมปชัญญะสมบูรณ์ไม่ได้</strong> กรณีแบบนี้ญาติมักต้อง<strong>ยื่นคำร้องต่อศาล</strong> เพื่อให้ศาลมีคำสั่ง และตั้งผู้ดูแลตามกฎหมาย (เช่น ผู้อนุบาลหรือผู้พิทักษ์) ให้เป็นผู้ทำนิติกรรมแทนหรือร่วมกับผู้ป่วย โดยใช้ใบรับรองแพทย์ประกอบคำร้อง</p>
      <div style="background:#fffbeb;border-left:4px solid #d97706;padding:12px 14px;border-radius:8px;margin:14px 0">
        <strong>ขอบเขตของเจ้าหน้าที่</strong>
        <ul style="margin:8px 0 0;padding-left:20px">
          <li>ให้ข้อมูลได้เฉพาะ <strong>ขั้นตอนของโรงพยาบาล ราคา และการนัดหมาย</strong></li>
          <li>คำถามว่าต้องยื่นคำร้องแบบใด ใช้เอกสารอะไร หรือศาลจะสั่งอย่างไร <strong>ให้แนะนำญาติไปปรึกษาทนายความหรือเจ้าหน้าที่ศาล</strong> เจ้าหน้าที่ไม่ให้คำปรึกษาทางกฎหมาย</li>
          <li><strong>ไม่รับปากล่วงหน้า</strong> ว่าแพทย์จะออกใบรับรองให้ เพราะขึ้นกับผลการตรวจประเมิน</li>
        </ul>
      </div>

      <h4>6. สรุปสำหรับรับสาย</h4>
      <ol>
        <li>ถามก่อนว่า <strong>จะนำใบรับรองไปใช้ทำอะไร</strong> (ทำธุรกรรม/มอบอำนาจ หรือแจ้งความพิการ)</li>
        <li>ทำธุรกรรม &#8594; ส่ง <strong>อายุรกรรม</strong> โทร. 1715 ต่อ 1110, 1111 · แจ้งความพิการ &#8594; ส่งตามอวัยวะที่พิการ (ตารางข้อ 1)</li>
        <li>แจ้งว่าอาจต้องพบแพทย์มากกว่า 1 ท่าน ตามกรณี และ<strong>ใบรับรองมีอายุไม่เกิน 1 เดือน</strong></li>
        <li>แจ้งราคาโดยประมาณ และย้ำว่าเป็นราคาเบื้องต้น</li>
      </ol>
`,
    quiz: [
      { q: 'ลูกค้าโทรมาแจ้งว่า จะพาคุณพ่อไปโอนที่ดินที่สำนักงานที่ดิน และเจ้าหน้าที่ที่ดินขอใบรับรองแพทย์ว่ามีสติสัมปชัญญะสมบูรณ์ ควรส่งลูกค้าไปที่แผนกใด',
        options: ['แผนกอายุรกรรม อาคาร A ชั้น 1 โทร. 1715 ต่อ 1110, 1111', 'แผนกเวชศาสตร์ฟื้นฟู', 'ศูนย์ หู คอ จมูก'], answer: 0 },
      { q: 'ผู้ป่วยมีโรคทางสมองหรือระบบประสาท ขั้นตอนแรกของการขอใบรับรองสติสัมปชัญญะคือข้อใด',
        options: ['ให้ญาติไปยื่นคำร้องต่อศาลก่อน', 'นัดพบแพทย์ระบบประสาทเพื่อตรวจประเมินและทดสอบ MOCA test', 'ออกใบรับรองแพทย์ได้ทันทีที่เคาน์เตอร์'], answer: 1 },
      { q: 'MOCA test ใช้เพื่อวัตถุประสงค์ใด',
        options: ['ตรวจการได้ยินและการมองเห็น', 'วัดกำลังกล้ามเนื้อแขนขา', 'คัดกรองภาวะสมองเสื่อม และประเมินว่าผู้ป่วยยังรับรู้และเข้าใจสิ่งที่จะทำหรือไม่'], answer: 2 },
      { q: 'ผู้ป่วยมีประวัติทางจิตเวชหรือมีพฤติกรรมแปรปรวน ควรนัดพบแพทย์ท่านใดเพื่อประเมินและออกใบรับรองแพทย์',
        options: ['จิตแพทย์', 'แพทย์ศัลยกรรมกระดูก', 'แพทย์เวชศาสตร์ฟื้นฟู'], answer: 0 },
      { q: 'กรณีที่ต้องใช้ใบรับรองแพทย์เพื่อขึ้นศาล หรือผู้ป่วยมีภาวะสมองเสื่อมจริงและไม่มีทางหายเป็นปกติ ใครเป็นผู้ออกใบรับรองแพทย์',
        options: ['พยาบาลหัวหน้าเวร', 'แพทย์นิติเวช หลังจากได้ใบประเมินจากแพทย์ระบบประสาทหรือจิตแพทย์แล้ว', 'แพทย์เวรห้องฉุกเฉิน'], answer: 1 },
      { q: 'ใบรับรองแพทย์ฉบับนี้มีอายุนานเท่าใด',
        options: ['ไม่เกิน 1 เดือน', 'ไม่เกิน 6 เดือน', 'ใช้ได้ตลอดไป'], answer: 0 },
      { q: 'ค่าออกใบรับรองแพทย์โดยแพทย์นิติเวช ราคาโดยประมาณเท่าใด',
        options: ['ประมาณ 1,500 บาท', 'ประมาณ 3,000 บาท', 'ประมาณ 7,500 บาท'], answer: 2 },
      { q: 'ผู้ป่วยแขนขาอ่อนแรงจากอัมพฤกษ์ ต้องการใบรับรองแพทย์เพื่อแจ้งความพิการ ควรส่งแผนกใด',
        options: ['เวชศาสตร์ฟื้นฟู', 'อายุรกรรม', 'จิตเวชผู้ใหญ่'], answer: 0 },
      { q: 'ผู้ป่วยนิ้วขาดจากอุบัติเหตุ ต้องการใบรับรองเพื่อแจ้งความพิการ ควรส่งแผนกใด',
        options: ['ศูนย์ หู คอ จมูก', 'ศัลยกรรมกระดูก', 'เวชศาสตร์ฟื้นฟู'], answer: 1 },
      { q: 'ญาติถามว่า ถ้าผลตรวจพบว่าผู้ป่วยสมองเสื่อมจริงจนทำนิติกรรมเองไม่ได้ จะต้องทำอย่างไรต่อ เจ้าหน้าที่ควรตอบอย่างไร',
        options: ['แจ้งว่าแพทย์จะออกใบรับรองว่าสติสัมปชัญญะสมบูรณ์ให้ไม่ได้ กรณีนี้มักต้องยื่นคำร้องต่อศาลเพื่อตั้งผู้ดูแลตามกฎหมาย และแนะนำให้ปรึกษาทนายความหรือเจ้าหน้าที่ศาล', 'แนะนำให้ญาติเซ็นเอกสารแทนผู้ป่วยไปก่อน', 'รับปากว่าจะขอให้แพทย์ออกใบรับรองว่าสติสัมปชัญญะสมบูรณ์ให้'], answer: 0 },
    ]
  },


  {
  id: 'S1',
  title: 'CPR / ACLS simulation',
  desc: 'แบบจำลองสถานการณ์ฉุกเฉินหัวใจหยุดเต้น ฝึกอ่านจังหวะหัวใจและตัดสินใจเลือกการรักษาแบบมีสถานการณ์จำลอง อ้างอิงแนวคิดตาม 2025 AHA Guidelines',
  thumbnail: 'https://raw.github.com/Kung54150/Med-LMS/main/CPR.jpg',
  category: 'ฝึกทักษะฉุกเฉิน',
  type: 'article',
  publishAt: '2026-09-18 16:29',
  embedPage: 'cpr',
  quiz: [
    {
      q: 'คุณได้เข้าฝึกสถานการณ์จำลองในเครื่องฝึก CPR/ACLS ครบตามที่กำหนดแล้วหรือไม่?',
      options: ['ฝึกจนครบแล้ว', 'ยังไม่ได้ฝึก'],
      answer: 0
    }
  ]
},

  {
    id: 'c12',
    title: 'การซักประวัติและการคัดกรองผู้ป่วยตามภาวะเร่งด่วน สำหรับ OPD อายุรกรรม',
    desc: '',
    thumbnail: 'https://raw.github.com/Kung54150/Med-LMS/main/c12-triage.jpg.jpg',
    category: 'Job Training',
    publishAt: '2026-08-27 21:00',
    type: 'article',
    reference: [
      'หลักการซักประวัติผู้ป่วยฉุกเฉินแบบ SAMPLE และ OPQRST — มาตรฐานการพยาบาลทั่วไป',
      'เกณฑ์การคัดแยกผู้ป่วยฉุกเฉิน (Triage) 5 ระดับ ตามแนวทางกระทรวงสาธารณสุขและหลักการสากล (Emergency Severity Index)',
      'สัญญาณชีพ (Vital Signs) ค่าปกติและค่าผิดปกติที่ต้องเฝ้าระวังในผู้ใหญ่ — มาตรฐานการพยาบาลทั่วไป'
    ],
    content: `
      <figure style="margin:0 0 18px;text-align:center">
        <img src="https://raw.githubusercontent.com/Kung54150/Med-LMS/main/c12-triage.jpg.jpg" alt="วิธีการคัดแยกผู้ป่วยฉุกเฉินตามระดับความเร่งด่วนและการส่งตรวจ" style="width:100%;max-width:700px;height:auto;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.15);display:block;margin:0 auto">
        <figcaption style="font-size:13px;color:#6b7280;margin-top:8px">
          ภาพที่ 1 วิธีการคัดแยกผู้ป่วยฉุกเฉินตามระดับความเร่งด่วนและการส่งตรวจ
        </figcaption>
      </figure>

      <p>บทเรียนนี้สรุป<strong>หลักการซักประวัติและการคัดกรองผู้ป่วยตามภาวะเร่งด่วน</strong> สำหรับบุคลากรที่ปฏิบัติงานใน OPD อายุรกรรม ครอบคลุมเทคนิคการซักประวัติและการวัดสัญญาณชีพ อาการที่ควรให้ความสนใจเป็นพิเศษ (Red Flags) และความตระหนักถึงระดับความรุนแรงของผู้ป่วยแต่ละราย เพื่อให้สามารถคัดแยกและส่งต่อผู้ป่วยได้อย่างเหมาะสมและปลอดภัย</p>

      <div style="background:#fffbeb;border-left:4px solid #f59e0b;padding:12px 16px;border-radius:8px;margin:16px 0">
        <strong>ข้อควรทราบ:</strong> เนื้อหานี้เป็นความรู้ทั่วไปเพื่อการทบทวน การตัดสินใจคัดแยกระดับความฉุกเฉินและการวินิจฉัยผู้ป่วยจริงต้องเป็นไปตามแนวทาง/มาตรฐานการคัดกรองฉบับล่าสุดของโรงพยาบาลและดุลพินิจของแพทย์/พยาบาลวิชาชีพที่ผ่านการอบรมด้านการคัดแยกผู้ป่วยโดยเฉพาะ
      </div>

      <h3>1) การซักประวัติผู้ป่วย (History Taking)</h3>
      <p>การซักประวัติที่เป็นระบบช่วยให้ประเมินอาการได้ครบถ้วนและไม่พลาดข้อมูลสำคัญ นิยมใช้หลัก 2 ชุดร่วมกัน ได้แก่</p>
      <p><strong>OPQRST — ใช้ซักลักษณะอาการสำคัญ (เช่น อาการปวด)</strong></p>
      <table style="width:100%;border-collapse:collapse;margin:12px 0">
        <thead>
          <tr style="background:#f0fdfa">
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ตัวย่อ</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ความหมาย</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="border:1px solid #d1d5db;padding:8px">O — Onset</td><td style="border:1px solid #d1d5db;padding:8px">อาการเริ่มเมื่อใด เกิดขึ้นทันทีทันใดหรือค่อยเป็นค่อยไป</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">P — Provocation/Palliation</td><td style="border:1px solid #d1d5db;padding:8px">อะไรทำให้อาการแย่ลงหรือดีขึ้น</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">Q — Quality</td><td style="border:1px solid #d1d5db;padding:8px">ลักษณะอาการเป็นอย่างไร เช่น ปวดแบบตื้อๆ แน่นๆ แสบ หรือปวดแปลบ</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">R — Region/Radiation</td><td style="border:1px solid #d1d5db;padding:8px">ตำแหน่งที่เป็น และร้าวไปที่ใดหรือไม่</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">S — Severity</td><td style="border:1px solid #d1d5db;padding:8px">ความรุนแรงของอาการ มักประเมินเป็นคะแนน 0-10</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">T — Time</td><td style="border:1px solid #d1d5db;padding:8px">ระยะเวลาที่เป็น เป็นต่อเนื่องหรือเป็นๆ หายๆ</td></tr>
        </tbody>
      </table>
      <p><strong>SAMPLE — ใช้ซักประวัติพื้นฐานโดยรวมของผู้ป่วย</strong></p>
      <table style="width:100%;border-collapse:collapse;margin:12px 0">
        <thead>
          <tr style="background:#f0fdfa">
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ตัวย่อ</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ความหมาย</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="border:1px solid #d1d5db;padding:8px">S — Signs/Symptoms</td><td style="border:1px solid #d1d5db;padding:8px">อาการและอาการแสดงที่พบในปัจจุบัน</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">A — Allergies</td><td style="border:1px solid #d1d5db;padding:8px">ประวัติการแพ้ยาหรือแพ้อาหาร</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">M — Medications</td><td style="border:1px solid #d1d5db;padding:8px">ยาที่รับประทานประจำ</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">P — Past medical history</td><td style="border:1px solid #d1d5db;padding:8px">โรคประจำตัวและประวัติการเจ็บป่วยในอดีต</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">L — Last oral intake</td><td style="border:1px solid #d1d5db;padding:8px">รับประทานอาหาร/น้ำครั้งสุดท้ายเมื่อใด</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">E — Events</td><td style="border:1px solid #d1d5db;padding:8px">เหตุการณ์หรือสิ่งที่ทำก่อนเกิดอาการ</td></tr>
        </tbody>
      </table>

      <h3>2) การวัดสัญญาณชีพ (Vital Signs)</h3>
      <p>สัญญาณชีพเป็นข้อมูลเชิงวัตถุที่สำคัญในการประเมินความรุนแรงของผู้ป่วย ค่าปกติในผู้ใหญ่โดยทั่วไปมีดังนี้</p>
      <table style="width:100%;border-collapse:collapse;margin:12px 0">
        <thead>
          <tr style="background:#f0fdfa">
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">สัญญาณชีพ</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ค่าปกติในผู้ใหญ่</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ค่าที่ต้องเฝ้าระวัง</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="border:1px solid #d1d5db;padding:8px">อุณหภูมิร่างกาย (Temperature)</td><td style="border:1px solid #d1d5db;padding:8px">36.5-37.4°C</td><td style="border:1px solid #d1d5db;padding:8px">37.5-38.4°C เริ่มมีไข้ (Low-grade fever) ต้องเฝ้าระวัง / ≥ 38.5°C ไข้สูง (ฉุกเฉินกว่า) / &lt; 35°C ภาวะตัวเย็นผิดปกติ</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">ชีพจร (Pulse Rate)</td><td style="border:1px solid #d1d5db;padding:8px">60-100 ครั้ง/นาที</td><td style="border:1px solid #d1d5db;padding:8px">&gt; 120 หรือ &lt; 50 ครั้ง/นาที</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">อัตราการหายใจ (Respiratory Rate)</td><td style="border:1px solid #d1d5db;padding:8px">12-20 ครั้ง/นาที</td><td style="border:1px solid #d1d5db;padding:8px">&gt; 24 หรือ &lt; 10 ครั้ง/นาที</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">ความดันโลหิต (Blood Pressure)</td><td style="border:1px solid #d1d5db;padding:8px">90-140 / 60-90 mmHg</td><td style="border:1px solid #d1d5db;padding:8px">Systolic &gt; 180 หรือ &lt; 90 mmHg</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">ความอิ่มตัวออกซิเจน (SpO2)</td><td style="border:1px solid #d1d5db;padding:8px">95-98%</td><td style="border:1px solid #d1d5db;padding:8px">ดูรายละเอียดระดับความรุนแรงในตารางย่อยด้านล่าง</td></tr>
        </tbody>
      </table>
      <p><strong>ข้อควรทราบเรื่องไข้:</strong> อุณหภูมิตั้งแต่ <strong>37.5°C ขึ้นไปถือว่าเริ่มมีไข้แล้ว</strong> (Low-grade fever) ไม่ใช่ค่าปกติ จึงควรเฝ้าระวังและซักประวัติอาการร่วมเพิ่มเติมตั้งแต่ระดับนี้ ไม่ต้องรอให้ถึง 38.5°C จึงเริ่มให้ความสนใจ โดยเฉพาะหากมีอาการร่วมอื่น เช่น ซึมลง หนาวสั่น หรือความดันโลหิตต่ำ ซึ่งอาจบ่งชี้การติดเชื้อที่รุนแรงขึ้น</p>
      <p><strong>ระดับความรุนแรงของค่า SpO2 (แบ่งเป็น 5 ระดับ):</strong></p>
      <table style="width:100%;border-collapse:collapse;margin:12px 0">
        <thead>
          <tr style="background:#f0fdfa">
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ค่า SpO2</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ระดับ</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">การดำเนินการ</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="border:1px solid #d1d5db;padding:8px">99-100%</td><td style="border:1px solid #d1d5db;padding:8px">ยอดเยี่ยม</td><td style="border:1px solid #d1d5db;padding:8px">ปกติ ไม่ต้องดำเนินการเพิ่มเติม</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">95-98%</td><td style="border:1px solid #d1d5db;padding:8px">ปกติ</td><td style="border:1px solid #d1d5db;padding:8px">ปกติ ไม่ต้องดำเนินการเพิ่มเติม</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">91-94%</td><td style="border:1px solid #d1d5db;padding:8px">ต่ำ</td><td style="border:1px solid #d1d5db;padding:8px">เฝ้าระวัง แจ้งพยาบาล/แพทย์ พิจารณาให้ออกซิเจนตามดุลยพินิจ</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">86-90%</td><td style="border:1px solid #d1d5db;padding:8px">ต่ำมาก</td><td style="border:1px solid #d1d5db;padding:8px">รีบแจ้งแพทย์ทันที เตรียมให้ออกซิเจนเสริม</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">≤ 85%</td><td style="border:1px solid #d1d5db;padding:8px">วิกฤต</td><td style="border:1px solid #d1d5db;padding:8px">ภาวะฉุกเฉิน ต้องรีบให้การช่วยเหลือและแจ้งแพทย์ทันที</td></tr>
        </tbody>
      </table>
      <p style="background:#fefce8;border-left:4px solid #eab308;padding:10px 14px;border-radius:4px"><strong>หมายเหตุสำหรับผู้ป่วยเด็ก:</strong> ค่าปกติของชีพจรและอัตราการหายใจในเด็กจะแตกต่างจากผู้ใหญ่และเปลี่ยนแปลงตามช่วงอายุอย่างมาก (เช่น ทารกแรกเกิดมีชีพจรและอัตราการหายใจสูงกว่าผู้ใหญ่มาก และจะค่อยๆ ลดลงตามอายุที่เพิ่มขึ้น) บทเรียนนี้ครอบคลุมเฉพาะค่าอ้างอิงสำหรับผู้ใหญ่ตามขอบเขตของ OPD อายุรกรรม หากพบผู้ป่วยเด็กมารับบริการ ควรใช้ตารางค่าปกติสัญญาณชีพเด็กแยกตามช่วงอายุของหน่วยงาน/กุมารเวชศาสตร์โดยเฉพาะ ไม่ควรใช้เกณฑ์ผู้ใหญ่ในบทเรียนนี้ประเมินผู้ป่วยเด็ก</p>

      <h3>3) การประเมิน Neuro Sign และระดับความรู้สึกตัว (Consciousness)</h3>
      <p>การประเมินระบบประสาทเบื้องต้นเป็นส่วนสำคัญที่ต้องทำควบคู่กับการวัดสัญญาณชีพทุกครั้ง โดยเฉพาะผู้ป่วยที่มีอาการซึม สับสน ชักเกร็ง อ่อนแรง หรือได้รับอุบัติเหตุที่ศีรษะ</p>
      <p><strong>3.1 การประเมินแบบเร็ว — AVPU</strong></p>
      <ul>
        <li><strong>A — Alert:</strong> รู้สึกตัวดี ตื่นเอง ตอบสนองต่อสิ่งเร้ารอบตัวเป็นปกติ</li>
        <li><strong>V — Verbal:</strong> ตอบสนองต่อเสียงเรียก ต้องเรียกจึงจะลืมตาหรือตอบสนอง</li>
        <li><strong>P — Pain:</strong> ตอบสนองต่อความเจ็บปวดเท่านั้น ไม่ตอบสนองต่อเสียงเรียก</li>
        <li><strong>U — Unresponsive:</strong> ไม่ตอบสนองต่อสิ่งเร้าใดๆ เลย</li>
      </ul>
      <p><strong>3.2 การประเมินแบบละเอียด — Glasgow Coma Scale (GCS)</strong> ให้คะแนนรวม 3-15 คะแนน จาก 3 องค์ประกอบ</p>
      <table style="width:100%;border-collapse:collapse;margin:12px 0">
        <thead>
          <tr style="background:#f0fdfa">
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">องค์ประกอบ</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">คะแนนเต็ม</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ความหมาย</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="border:1px solid #d1d5db;padding:8px">Eye opening (E)</td><td style="border:1px solid #d1d5db;padding:8px">4 คะแนน</td><td style="border:1px solid #d1d5db;padding:8px">การลืมตา: ลืมเอง (4) เรียกแล้วลืม (3) เจ็บแล้วลืม (2) ไม่ลืมเลย (1)</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">Verbal response (V)</td><td style="border:1px solid #d1d5db;padding:8px">5 คะแนน</td><td style="border:1px solid #d1d5db;padding:8px">การพูด: พูดคุยรู้เรื่อง (5) สับสน (4) พูดเป็นคำๆ (3) ส่งเสียงไม่เป็นคำ (2) ไม่ส่งเสียง (1)</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">Motor response (M)</td><td style="border:1px solid #d1d5db;padding:8px">6 คะแนน</td><td style="border:1px solid #d1d5db;padding:8px">การเคลื่อนไหว: ทำตามคำสั่งได้ (6) รู้ตำแหน่งที่เจ็บ (5) ชักแขนขาหนีเมื่อเจ็บ (4) งอแขนผิดปกติ (3) เหยียดแขนผิดปกติ (2) ไม่ขยับเลย (1)</td></tr>
        </tbody>
      </table>
      <p>คะแนน GCS รวม <strong>13-15 = บาดเจ็บ/ผิดปกติเล็กน้อย, 9-12 = ปานกลาง, 8 หรือต่ำกว่า = รุนแรง</strong> (ถือเป็นภาวะฉุกเฉินที่ต้องดูแลทางเดินหายใจและแจ้งแพทย์ทันที)</p>
      <p><strong>3.3 การประเมินรูม่านตา (Pupil Check)</strong> ควรตรวจขนาดรูม่านตาทั้งสองข้างว่าเท่ากันหรือไม่ และปฏิกิริยาต่อแสง (ตอบสนองไวหรือช้า) ตามหลัก PERRLA (Pupils Equal, Round, Reactive to Light and Accommodation) รูม่านตาสองข้างขนาดไม่เท่ากัน หรือไม่ตอบสนองต่อแสง ถือเป็นสัญญาณอันตรายทางระบบประสาทที่ต้องรีบแจ้งแพทย์ทันที</p>
      <p>ผู้ป่วยที่มีความเสี่ยงทางระบบประสาท (เช่น อุบัติเหตุศีรษะ สงสัยโรคหลอดเลือดสมอง หรือซึมลงเรื่อยๆ) ควรได้รับการประเมิน Neuro sign ซ้ำเป็นระยะตามความเหมาะสม และหากพบระดับความรู้สึกตัวลดลงจากเดิม ต้องรายงานแพทย์ทันทีโดยไม่รอผลตรวจอื่น</p>

      <h3>4) อาการที่ควรให้ความสนใจเป็นพิเศษ (Red Flags)</h3>
      <p>อาการต่อไปนี้เป็นสัญญาณเตือนที่บ่งชี้ว่าผู้ป่วยอาจมีภาวะร้ายแรงแฝงอยู่ ต้องรีบแจ้งแพทย์และจัดลำดับให้ได้รับการตรวจก่อนผู้ป่วยรายอื่น</p>
      <ul>
        <li><strong>เจ็บหน้าอก</strong> โดยเฉพาะแบบแน่นหรือกดทับ ร้าวไปแขน คอ หรือกราม ร่วมกับเหงื่อออก ใจสั่น หรือหายใจลำบาก — สงสัยภาวะหัวใจขาดเลือดเฉียบพลัน</li>
        <li><strong>หายใจลำบากเฉียบพลัน</strong> หายใจเร็ว หอบเหนื่อย พูดเป็นประโยคไม่จบ ริมฝีปากเขียวคล้ำ</li>
        <li><strong>อาการทางระบบประสาทเฉียบพลัน</strong> ตามหลัก FAST — Face (หน้าเบี้ยว), Arm (แขนขาอ่อนแรงข้างเดียว), Speech (พูดไม่ชัด/พูดลำบาก), Time (ต้องรีบพบแพทย์ทันที) — สงสัยภาวะหลอดเลือดสมอง</li>
        <li><strong>ระดับความรู้สึกตัวเปลี่ยนแปลง</strong> ซึมลง สับสน เพ้อ หรือไม่ตอบสนอง</li>
        <li><strong>เลือดออกผิดปกติ</strong> อาเจียนเป็นเลือด ถ่ายดำ ถ่ายเป็นเลือดสด หรือเลือดออกไม่หยุด</li>
        <li><strong>ไข้สูงร่วมกับซึมหรือความดันโลหิตต่ำ</strong> — สงสัยภาวะติดเชื้อในกระแสเลือด (Sepsis)</li>
        <li><strong>ปวดท้องรุนแรงเฉียบพลัน</strong> โดยเฉพาะร่วมกับท้องแข็ง กดเจ็บทั่วท้อง หรือไข้สูง</li>
        <li><strong>สัญญาณชีพผิดปกติชัดเจน</strong> ตามตารางในหัวข้อที่ 2 ไม่ว่าจะมีอาการร่วมอื่นหรือไม่</li>
      </ul>

      <h3>5) ความตระหนักถึงความรุนแรงและการคัดแยกผู้ป่วย (Triage)</h3>
      <p>การคัดแยกผู้ป่วยตามระดับความเร่งด่วนช่วยจัดลำดับการเข้าตรวจให้เหมาะสมกับความเสี่ยงของแต่ละราย โดยทั่วไปแบ่งเป็น 5 ระดับ (ตามหลักสากลและแนวทางกระทรวงสาธารณสุข)</p>
      <table style="width:100%;border-collapse:collapse;margin:12px 0">
        <thead>
          <tr style="background:#f0fdfa">
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ระดับ</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ความหมาย</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ตัวอย่าง</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="border:1px solid #d1d5db;padding:8px">1 — วิกฤต (Resuscitation)</td><td style="border:1px solid #d1d5db;padding:8px">เสี่ยงเสียชีวิตทันที ต้องช่วยเหลือทันที</td><td style="border:1px solid #d1d5db;padding:8px">หัวใจหยุดเต้น หยุดหายใจ ช็อกรุนแรง</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">2 — ฉุกเฉิน (Emergent)</td><td style="border:1px solid #d1d5db;padding:8px">อาการรุนแรง ต้องได้รับการดูแลภายในไม่กี่นาที</td><td style="border:1px solid #d1d5db;padding:8px">เจ็บหน้าอกสงสัยหัวใจขาดเลือด อาการ FAST บวก</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">3 — เร่งด่วน (Urgent)</td><td style="border:1px solid #d1d5db;padding:8px">มีความเสี่ยงต้องได้รับการประเมินโดยเร็ว</td><td style="border:1px solid #d1d5db;padding:8px">ไข้สูงร่วมกับสัญญาณชีพผิดปกติ ปวดท้องรุนแรง</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">4 — กึ่งเร่งด่วน (Semi-urgent)</td><td style="border:1px solid #d1d5db;padding:8px">อาการไม่รุนแรงมาก สัญญาณชีพค่อนข้างคงที่</td><td style="border:1px solid #d1d5db;padding:8px">ปวดท้องเรื้อรังไม่รุนแรง ไข้ต่ำ</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">5 — ไม่เร่งด่วน (Non-urgent)</td><td style="border:1px solid #d1d5db;padding:8px">อาการเล็กน้อย ไม่มีความเสี่ยงเร่งด่วน</td><td style="border:1px solid #d1d5db;padding:8px">มาตรวจตามนัด ตรวจสุขภาพทั่วไป</td></tr>
        </tbody>
      </table>
      <p>หลักสำคัญของการคัดแยก คือ<strong>ใช้ทั้งข้อมูลจากการซักประวัติและสัญญาณชีพร่วมกัน</strong> ไม่ตัดสินจากคำบอกเล่าของผู้ป่วยเพียงอย่างเดียว เพราะผู้ป่วยบางรายอาจบอกอาการเบากว่าความรุนแรงที่แท้จริง (เช่น ผู้สูงอายุหรือผู้ป่วยเบาหวานที่มีภาวะกล้ามเนื้อหัวใจขาดเลือดแบบไม่มีอาการเจ็บหน้าอกชัดเจน) จึงต้องอาศัยการสังเกตอาการแสดงและสัญญาณชีพประกอบการตัดสินใจเสมอ</p>

      <div style="background:#fef2f2;border-left:4px solid #dc2626;padding:12px 16px;border-radius:8px;margin:16px 0">
        <strong>บทบาทของพยาบาล/เจ้าหน้าที่ OPD:</strong> ซักประวัติและวัดสัญญาณชีพผู้ป่วยทุกรายตั้งแต่จุดคัดกรองแรกรับ สังเกตอาการ Red Flags อย่างเคร่งครัด หากพบสัญญาณอันตรายต้องรีบแจ้งแพทย์และจัดคิวให้ผู้ป่วยได้รับการตรวจก่อนตามระดับความเร่งด่วน การตัดสินใจสุดท้ายเกี่ยวกับการวินิจฉัยและการรักษายังคงอยู่ในดุลพินิจของแพทย์
      </div>
    `,
    quiz: [
      { q: 'หลักการซักประวัติแบบ OPQRST ตัวอักษร "O" หมายถึงอะไร?', options: ['Onset (อาการเริ่มเมื่อใด)', 'Overall (ภาพรวมอาการ)', 'Origin (แหล่งที่มาของโรค)', 'Outcome (ผลลัพธ์การรักษา)'], answer: 0 },
      { q: 'ตัวอักษร "S" ในหลัก SAMPLE หมายถึงอะไร?', options: ['Surgery (ประวัติการผ่าตัด)', 'Signs/Symptoms (อาการและอาการแสดง)', 'Severity (ความรุนแรง)', 'Sleep (การนอนหลับ)'], answer: 1 },
      { q: 'ตัวอักษร "L" ในหลัก SAMPLE หมายถึงอะไร?', options: ['Location (ตำแหน่งอาการ)', 'Lab (ผลตรวจทางห้องปฏิบัติการ)', 'Last oral intake (รับประทานอาหาร/น้ำครั้งสุดท้าย)', 'Level of consciousness (ระดับความรู้สึกตัว)'], answer: 2 },
      { q: 'อุณหภูมิร่างกายเท่าใดถือว่า "เริ่มมีไข้" (Low-grade fever) แล้ว ไม่ถือว่าเป็นค่าปกติอีกต่อไป?', options: ['36.8°C', '37.0°C', '37.2°C', '37.5°C ขึ้นไป'], answer: 3 },
      { q: 'อัตราการหายใจปกติในผู้ใหญ่อยู่ในช่วงใด?', options: ['12-20 ครั้ง/นาที', '5-10 ครั้ง/นาที', '25-30 ครั้ง/นาที', '35-40 ครั้ง/นาที'], answer: 0 },
      { q: 'ค่า SpO2 ระดับใดที่ถือว่าอยู่ในภาวะวิกฤต (Critical) ต้องรีบให้การช่วยเหลือและแจ้งแพทย์ทันที?', options: ['96%', 'ต่ำกว่าหรือเท่ากับ 85%', '98%', '100%'], answer: 1 },
      { q: 'การประเมินระดับความรู้สึกตัวแบบง่ายที่ใช้หลัก Alert, Verbal, Pain, Unresponsive เรียกว่าอะไร?', options: ['GCS', 'FAST', 'AVPU', 'OPQRST'], answer: 2 },
      { q: 'หลัก FAST ใช้สำหรับประเมินภาวะใดเป็นหลัก?', options: ['ภาวะหัวใจขาดเลือด', 'ภาวะติดเชื้อในกระแสเลือด', 'ภาวะขาดน้ำ', 'ภาวะหลอดเลือดสมอง (Stroke)'], answer: 3 },
      { q: 'ตัวอักษร "A" ในหลัก FAST หมายถึงอะไร?', options: ['Arm (แขนขาอ่อนแรงข้างเดียว)', 'Alert (ความรู้สึกตัว)', 'Allergy (ประวัติแพ้)', 'Airway (ทางเดินหายใจ)'], answer: 0 },
      { q: 'อาการเจ็บหน้าอกแบบใดที่ควรสงสัยภาวะหัวใจขาดเลือดเฉียบพลันเป็นพิเศษ?', options: ['เจ็บแปลบๆ ชั่วคราวเมื่อกดบริเวณกระดูกซี่โครง', 'แน่นหรือกดทับ ร้าวไปแขน คอ หรือกราม ร่วมกับเหงื่อออก', 'เจ็บเมื่อหายใจเข้าลึกๆ เท่านั้น', 'เจ็บเฉพาะเวลากลืนอาหาร'], answer: 1 },
      { q: 'ไข้สูงร่วมกับซึมและความดันโลหิตต่ำ ควรสงสัยภาวะใด?', options: ['ภาวะขาดน้ำเล็กน้อย', 'ภาวะเครียดทั่วไป', 'ภาวะติดเชื้อในกระแสเลือด (Sepsis)', 'ภาวะนอนไม่หลับ'], answer: 2 },
      { q: 'ผู้ป่วยระดับ Triage ใดที่ต้องได้รับการช่วยเหลือทันทีเนื่องจากเสี่ยงเสียชีวิต?', options: ['ระดับ 3 เร่งด่วน (Urgent)', 'ระดับ 4 กึ่งเร่งด่วน', 'ระดับ 5 ไม่เร่งด่วน', 'ระดับ 1 วิกฤต (Resuscitation)'], answer: 3 },
      { q: 'การตรวจรูม่านตาสองข้างแล้วพบว่าขนาดไม่เท่ากันหรือไม่ตอบสนองต่อแสง บ่งชี้ถึงสิ่งใด?', options: ['สัญญาณอันตรายทางระบบประสาทที่ต้องรีบแจ้งแพทย์ทันที', 'ภาวะขาดน้ำทั่วไป', 'ภาวะขาดสารอาหาร', 'เป็นเรื่องปกติไม่ต้องกังวล'], answer: 0 },
      { q: 'คะแนน Glasgow Coma Scale (GCS) รวมเท่าใดที่จัดว่าอยู่ในระดับรุนแรง ต้องดูแลทางเดินหายใจและแจ้งแพทย์ทันที?', options: ['12-15 คะแนน', '8 คะแนนหรือต่ำกว่า', '9-12 คะแนน', 'ไม่มีเกณฑ์คะแนนที่ใช้ตัดสิน'], answer: 1 },
      { q: 'ข้อใดเป็นสัญญาณเตือน (Red Flag) ที่ต้องรีบแจ้งแพทย์ทันที?', options: ['ปวดเมื่อยกล้ามเนื้อเล็กน้อยหลังออกกำลังกาย', 'นอนไม่หลับเป็นครั้งคราว', 'หายใจลำบากเฉียบพลัน หอบเหนื่อย ริมฝีปากเขียวคล้ำ', 'เบื่ออาหารเล็กน้อย 1 วัน'], answer: 2 },
      { q: 'ความดันโลหิต Systolic ระดับใดที่ถือว่าผิดปกติต้องเฝ้าระวัง?', options: ['110 mmHg', '120 mmHg', '130 mmHg', 'มากกว่า 180 mmHg'], answer: 3 },
      { q: 'ชีพจรระดับใดที่ถือว่าผิดปกติและต้องเฝ้าระวังเป็นพิเศษ?', options: ['มากกว่า 120 ครั้ง/นาที', '70 ครั้ง/นาที', '85 ครั้ง/นาที', '95 ครั้ง/นาที'], answer: 0 },
      { q: 'อาการปวดท้องแบบใดที่จัดเป็นอาการที่ควรให้ความสนใจเป็นพิเศษ?', options: ['ปวดท้องเล็กน้อยหลังทานอาหารมื้อใหญ่', 'ปวดท้องรุนแรงเฉียบพลันร่วมกับท้องแข็งและไข้สูง', 'ปวดท้องเป็นครั้งคราวก่อนมีประจำเดือน', 'ปวดท้องเล็กน้อยจากท้องอืด'], answer: 1 },
      { q: 'บทบาทของพยาบาล/เจ้าหน้าที่ OPD ในการคัดแยกผู้ป่วยคือข้อใด?', options: ['ตัดสินใจวินิจฉัยและสั่งการรักษาแทนแพทย์', 'ปฏิเสธไม่รับตรวจผู้ป่วยที่มีอาการไม่ชัดเจน', 'ซักประวัติ วัดสัญญาณชีพ สังเกต Red Flags และแจ้งแพทย์เมื่อพบความผิดปกติ', 'ให้ยาทุกชนิดแก่ผู้ป่วยก่อนพบแพทย์'], answer: 2 },
      { q: 'เครื่องมือประเมินระดับความรู้สึกตัวที่ละเอียดกว่า AVPU และให้คะแนนเป็นตัวเลขคือข้อใด?', options: ['FAST', 'OPQRST', 'SAMPLE', 'Glasgow Coma Scale (GCS)'], answer: 3 }
    ]
  },


  {
    id: 'c11',
    title: 'การส่องกล้องระบบทางเดินอาหาร (Gastroscopy และ Colonoscopy)',
    desc: '',
    thumbnail: 'https://raw.github.com/Kung54150/Med-LMS/main/EGD.jpg',
    category: 'Job Training',
    publishAt: '2026-08-27 21:00',
    type: 'article',
    reference: [
      'โรงพยาบาลเอกชัย. PI-NSO-007 Rev.2. คำแนะนำผู้ป่วยส่องกล้องตรวจทางเดินอาหารส่วนบน (Gastroscopy). บังคับใช้ 10/08/2568.',
      'โรงพยาบาลเอกชัย. PI-NSO-008 Rev.2. คำแนะนำผู้ป่วยส่องกล้องตรวจทางเดินอาหารส่วนล่าง (Colonoscopy) หรือส่องกล้องตรวจทางเดินอาหารส่วนบนร่วมกับส่วนล่าง. บังคับใช้ 10/08/2568.',
      'โรงพยาบาลเอกชัย. เว็บไซต์ศูนย์ศัลยกรรม: การตรวจคัดกรองมะเร็งลำไส้ใหญ่ด้วยการส่องกล้อง (ekachaihospital.com/th/cancer-colono-2).'
    ],
    content: `
      <figure style="margin:0 0 18px;text-align:center">
        <img src="https://raw.github.com/Kung54150/Med-LMS/main/EGD.jpg" alt="ภาพประชาสัมพันธ์การตรวจคัดกรองมะเร็งลำไส้ด้วยการส่องกล้อง โรงพยาบาลเอกชัย" style="width:100%;max-width:700px;height:auto;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.15);display:block;margin:0 auto">
        <figcaption style="font-size:13px;color:#6b7280;margin-top:8px">
          ภาพที่ 1 ภาพประชาสัมพันธ์การตรวจคัดกรองมะเร็งลำไส้ใหญ่ด้วยการส่องกล้อง (ที่มา: เว็บไซต์โรงพยาบาลเอกชัย)
        </figcaption>
      </figure>

      <p>บทเรียนนี้สรุป<strong>ความรู้พื้นฐานเรื่องการส่องกล้องระบบทางเดินอาหาร</strong> ทั้งการส่องกล้องทางเดินอาหารส่วนบน (Gastroscopy) และการส่องกล้องทางเดินอาหารส่วนล่าง (Colonoscopy) โดยอ้างอิงจากเอกสารคำแนะนำผู้ป่วยฉบับจริงของโรงพยาบาลเอกชัย (PI-NSO-007 และ PI-NSO-008) ครอบคลุมความหมาย ข้อบ่งชี้ ขั้นตอนการตรวจ ความเสี่ยง การเตรียมตัว และคำแนะนำก่อน-หลังการตรวจ เพื่อให้บุคลากรสามารถให้ข้อมูลแก่ผู้ป่วยได้อย่างถูกต้อง</p>

      <h3>1) ความหมายของการส่องกล้องระบบทางเดินอาหาร</h3>
      <p><strong>การส่องกล้องตรวจทางเดินอาหารส่วนบน (Gastroscopy)</strong> คือการส่องกล้องตรวจดูลักษณะของทางเดินอาหารตั้งแต่หลอดอาหาร (Esophagus) จนถึงลำไส้เล็กส่วนต้น (Duodenum) โดยใช้กล้องชนิดอ่อน (Flexible Endoscope) ขนาดเส้นผ่านศูนย์กลาง 0.8–1 เซนติเมตร มีไฟส่องตรงส่วนปลายภาพที่เห็นจะมาจากปลายสุดของกล้อง และการส่องกล้องนี้สามารถรักษาและตัดชิ้นเนื้อส่งตรวจทางพยาธิวิทยาได้</p>
      <p><strong>การส่องกล้องตรวจทางเดินอาหารส่วนล่าง (Colonoscopy)</strong> คือการส่องกล้องเข้าไปตรวจในลำไส้ใหญ่ทั้งหมด เพื่อดูลักษณะของลำไส้ใหญ่ โดยใช้กล้องชนิดอ่อนขนาดเส้นผ่านศูนย์กลางใหญ่กว่า 10–13 มิลลิเมตร และยาว 160–180 เซนติเมตร สามารถตรวจได้ตั้งแต่ทวารหนัก (Anus) ลำไส้ตรง (Rectum) จนถึงลำไส้ใหญ่ (Colon) ทั้งหมด</p>
      <p>ทั้งสองวิธีนอกจากใช้วินิจฉัยแล้ว ยังสามารถใช้รักษาโรคบางอย่างได้ เช่น การตัดเอาเนื้องอกที่มีลักษณะเป็นติ่งเนื้อยื่นเข้าไปในทางเดินอาหารออก โดยไม่ต้องผ่าตัดทางหน้าท้องเหมือนปกติ</p>

      <h3>2) ข้อบ่งชี้ในการส่องกล้อง</h3>
      <p><strong>ข้อบ่งชี้ของการส่องกล้องทางเดินอาหารส่วนบน (Gastroscopy)</strong></p>
      <ul>
        <li>ผู้ป่วยที่มีเลือดออกจากทางเดินอาหารส่วนบน</li>
        <li>อาการปวดท้องส่วนบนที่ได้รับการรักษาที่เหมาะสมแล้วยังไม่หาย</li>
        <li>อาการปวดท้องส่วนบนที่สัมพันธ์กับอาการหรือการแสดงอื่นๆ ที่น่าสงสัยว่าจะมีโรคที่ร้ายแรง เช่น เบื่ออาหาร น้ำหนักลด หรือพบอาการในผู้ป่วยที่อายุ 45 ปีขึ้นไป</li>
        <li>อาการกลืนลำบาก หรือกลืนแล้วเจ็บ</li>
        <li>อาการของโรคกรดไหลย้อนกลับ (GERD) ที่ไม่หายหรือเกิดใหม่ ถึงแม้จะได้รับการรักษาที่เหมาะสม</li>
        <li>อาการอาเจียนที่ติดต่อกันเป็นเวลานานพอควรที่ไม่ทราบสาเหตุ</li>
        <li>ผู้ป่วยที่มีโรคหลักอื่นและมีประวัติของพยาธิสภาพของทางเดินอาหารส่วนบนที่การวางแผนการรักษาอาจมีผลต่อพยาธิสภาพของทางเดินอาหารส่วนบน</li>
        <li>ต้องการวินิจฉัยที่แน่นอนในผู้ป่วยที่มีภาพถ่ายรังสีผิดปกติ เช่น พบแผลหรือเนื้องอกในกระเพาะอาหาร</li>
        <li>ต้องการตัดชิ้นเนื้อเพื่อพิสูจน์ หรือเก็บของเหลว น้ำย่อยตรวจ</li>
        <li>เพื่อประเมินการบาดเจ็บของทางเดินอาหารในผู้ป่วยที่กินสารกัดกร่อน</li>
        <li>เพื่อต้องเอาสิ่งแปลกปลอม ตัดเนื้อเพื่อพิสูจน์ หรือเก็บของเหลว น้ำย่อยตรวจ</li>
        <li>เพื่อต้องใส่สายให้อาหารชนิดต่างๆ เช่น PEG, PEJ</li>
        <li>เพื่อรักษาการตีบแคบของทางเดินอาหารโดยการขยาย หรือใส่ท่อ หรือการฉีดยา</li>
      </ul>
      <p><strong>ข้อบ่งชี้ของการส่องกล้องทางเดินอาหารส่วนล่าง (Colonoscopy)</strong></p>
      <ul>
        <li>ถ่ายอุจจาระมีมูก หรือมีเลือด</li>
        <li>ถ่ายอุจจาระผิดปกติ บางครั้งท้องผูก บางครั้งท้องเสีย</li>
        <li>มีไข้หรือน้ำหนักลดโดยไม่ทราบสาเหตุ</li>
        <li>ถ่ายอุจจาระผิดปกติในผู้สูงอายุ หรือมีประวัติคนในครอบครัวเป็นมะเร็งลำไส้หลายๆ คน</li>
      </ul>
      <p>นอกจากนี้ เว็บไซต์ของโรงพยาบาลยังระบุ<strong>สัญญาณเตือน</strong>ที่ควรพบแพทย์เพื่อพิจารณาตรวจคัดกรองมะเร็งลำไส้ใหญ่ ได้แก่ ปวดท้อง แน่นท้อง ท้องอืดบ่อย เบื่ออาหารร่วมกับน้ำหนักลด กลืนลำบาก ภาวะซีด และถ่ายอุจจาระท้องผูกสลับท้องเสีย</p>

      <h3>3) ขั้นตอนการตรวจโดยสังเขป</h3>
      <ul>
        <li>ผู้ป่วยต้องลงนามในใบยินยอมรับการรักษา (Consent Form) ก่อนตรวจ โดยแพทย์จะเป็นผู้ชี้แจงให้ทราบข้อมูลเกี่ยวกับประโยชน์และภาวะแทรกซ้อนของหัตถการ หากผู้ป่วยอายุต่ำกว่า 20 ปี ต้องให้ผู้ปกครองลงนามอนุญาตในใบยินยอมด้วย</li>
        <li>แพทย์จะให้ยานอนหลับ ลดปวด และคลายกังวลระหว่างตรวจ โดยการฉีดยา (โดยเฉพาะการส่องกล้องทางเดินอาหารส่วนล่าง)</li>
        <li>ใช้กล้องชนิดอ่อน (Flexible Endoscope) สอดเข้าทางปาก (สำหรับ Gastroscopy) หรือทางทวารหนัก (สำหรับ Colonoscopy) เพื่อตรวจดูลักษณะทางเดินอาหารโดยตรงผ่านภาพจากปลายกล้อง</li>
        <li>ระหว่างตรวจ หากพบติ่งเนื้อหรือเนื้อผิดปกติ แพทย์สามารถตัดชิ้นเนื้อส่งตรวจทางพยาธิวิทยาได้ทันที หรือทำการรักษา เช่น ตัดติ่งเนื้อออกโดยไม่ต้องผ่าตัดทางหน้าท้อง</li>
        <li>หลังตรวจเสร็จ ผู้ป่วยจะได้รับการดูแลจนกว่าจะรู้สึกตัวดีก่อนกลับบ้านหรือย้ายไปพักฟื้น</li>
      </ul>

      <h3>4) ความเสี่ยงและภาวะแทรกซ้อนของการตรวจ</h3>
      <p><strong>Gastroscopy:</strong> มีความปลอดภัยสูง โอกาสเกิดภาวะแทรกซ้อนไม่เกิน 0.1% (1 ใน 1,000–10,000 ราย) เช่น การสำลัก ทางเดินอาหารอาจทะลุหรือฉีกขาด ซึ่งพบได้น้อยมาก หากมีการตัดชิ้นเนื้อเล็กๆ เพื่อส่งตรวจทางพยาธิวิทยา อาจมีเลือดออกมาบ้างซึ่งจะหยุดได้เอง</p>
      <p><strong>Colonoscopy:</strong> ถือเป็นหัตถการที่ค่อนข้างปลอดภัย ใช้เวลาทำไม่นาน หากมีการตัดชิ้นเนื้อเพื่อส่งตรวจทางพยาธิวิทยา อาจมีเลือดออกบ้างซึ่งจะหยุดได้เอง หรือถ้ามีการตัดติ่งเนื้อในลำไส้ อาจมีอัตราเสี่ยงในการมีเลือดออกหรือลำไส้รั่วได้ประมาณ 0.1% (1 ใน 1,000–10,000 ราย) ซึ่งแพทย์จะดำเนินการแก้ไขปัญหาได้ทันที</p>

      <h3>5) การเตรียมตัวก่อนการส่องกล้อง</h3>
      <p><strong>การเตรียมตัวก่อน Gastroscopy</strong></p>
      <ul>
        <li>งดน้ำและอาหารทุกชนิด ตั้งแต่เที่ยงคืนหรืออย่างน้อย 6 ชั่วโมงก่อนตรวจ เพื่อป้องกันการอุดตันทางเดินหายใจที่อาจเกิดขึ้นจากการอาเจียนและสำลักเศษอาหารเข้าไปขณะทำหัตถการ</li>
        <li>รักษาความสะอาดของปากและฟัน คือแปรงฟันก่อนตรวจและเข้าวันตรวจ เพื่อป้องกันการติดเชื้อของช่องปากและทางเดินหายใจส่วนต้น หากผู้ป่วยใส่ฟันปลอม จะเป็นชนิดใดก็ตามควรถอดออกในวันส่องกล้อง เพื่อป้องกันอุบัติเหตุที่อาจเกิดขึ้นจากการเลื่อนหลุด และการอุดตันทางเดินหายใจ</li>
        <li>หากผู้ป่วยรับประทานยาละลายลิ่มเลือดประจำ เช่น aspirin, warfarin, ticlid จะต้องงดยาก่อนวันทำการตรวจอย่างน้อย 7 วัน เพื่อป้องกันการตกเลือด หากมีข้อสงสัยเกี่ยวกับยาที่ใช้ประจำว่ามีผลต่อการตรวจหรือไม่ ให้ปรึกษาแพทย์ผู้ตรวจ</li>
        <li>มาถึงโรงพยาบาลก่อนเวลาตรวจ 1 ชั่วโมง</li>
        <li>งดการแต่งหน้า ทาเล็บ หรือทำเล็บเจลในวันที่เข้ารับการส่องกล้อง</li>
        <li>หากใส่ contact lens หรือฟันปลอม กรุณาแจ้งเจ้าหน้าที่เพื่อทำการถอดออกก่อนทำการส่องกล้อง</li>
      </ul>
      <p><strong>การเตรียมตัวก่อน Colonoscopy</strong></p>
      <ul>
        <li>เตรียมลำไส้ให้สะอาด โดยหลีกเลี่ยงอาหารกากใยสูงตั้งแต่ 1–2 วันก่อนตรวจ และรับประทานอาหารอ่อน ย่อยง่าย เช่น ข้าวต้ม โจ๊ก เต้าหู้ ขนมปังสีขาว หรืออาหารเหลวใส เช่น ซุปใส เจลลี่ น้ำผลไม้ใส</li>
        <li>รับประทานยาระบายหรือยาล้างลำไส้ตามที่แพทย์สั่ง (เช่น Picoprep/Niflec/Swift) โดยผสมน้ำดื่มให้หมดตามเวลาที่กำหนด</li>
        <li>งดน้ำและอาหารตั้งแต่เวลาที่กำหนดจนกว่าจะทำการส่องกล้องเสร็จสิ้น</li>
        <li>เจ้าหน้าที่อาจดำเนินการสวนล้างลำไส้ให้ซ้ำ แม้ว่าจะทานยาระบายมาแล้ว เพื่อประสิทธิภาพของการส่องกล้องตรวจ หากอุจจาระยังไม่ใสอาจต้องทำการสวนล้างลำไส้ก่อนทำการส่องกล้อง</li>
        <li>มาถึงโรงพยาบาลก่อนเวลาตรวจ 1–2 ชั่วโมง</li>
        <li>งดการแต่งหน้า ทาเล็บ หรือทำเล็บเจลในวันที่เข้ารับการส่องกล้อง</li>
        <li>หากใส่ contact lens หรือฟันปลอม กรุณาแจ้งเจ้าหน้าที่เพื่อนำออกก่อนการส่องกล้อง</li>
        <li>ควรแจ้งให้แพทย์ผู้ตรวจทราบก่อนได้รับการตรวจ ว่าท่านแพ้ยาอะไรบ้าง หรือมีโรคประจำตัวอะไรบ้าง หากรับประทานยาละลายลิ่มเลือดประจำ เช่น aspirin, warfarin, ticlid จะต้องงดยาก่อนวันทำการตรวจอย่างน้อย 5–7 วัน หรือตามดุลพินิจแพทย์</li>
        <li>ต้องลงนามในใบยินยอมรับการรักษา (Consent Form) หากอายุต่ำกว่า 20 ปี จำเป็นต้องให้ผู้ปกครองลงนามอนุญาตในใบยินยอมการรักษาด้วย</li>
      </ul>

      <h3>6) คำแนะนำการปฏิบัติตัวหลังการส่องกล้อง</h3>
      <p><strong>หลัง Gastroscopy</strong></p>
      <ul>
        <li>ให้ผู้ป่วยนอนพักบนเตียงประมาณ 1–2 ชั่วโมง หรือจนกว่าจะรู้สึกตัวดี</li>
        <li>สังเกตอาการผิดปกติที่อาจเกิดขึ้น เช่น ในรายที่ได้รับการขยายหลอดอาหาร ถ้าผู้ป่วยมีอาการเจ็บปวดอย่างรุนแรงที่คอ หน้าอก หายใจลำบาก มีเลือดออก หรือกลืนไม่ได้ ให้รีบแจ้งแพทย์ผู้ตรวจทันที</li>
        <li>อาการชาในลำคอจะหายไปภายใน 1 ชั่วโมง ในระหว่างนี้ให้งดน้ำและอาหารไว้ก่อน จนกว่าอาการชาจะหายไป เมื่ออาการชาในลำคอหายไป ให้ทดลองจิบน้ำก่อน ถ้าไม่มีอาการสำลักจึงดื่มน้ำได้ มื้อแรกให้รับประทานอาหารอ่อน ในบางรายอาจมีเจ็บบริเวณลำคอบ้างเล็กน้อย เนื่องจากการใส่กล้องตรวจแต่อาการจะหายไปในไม่ช้า</li>
        <li>ผู้ป่วยควรมาพบแพทย์ตามนัด โดยเฉพาะในรายที่มีการส่งชิ้นเนื้อตรวจ เพื่อฟังผลชิ้นเนื้อ</li>
      </ul>
      <p><strong>หลัง Colonoscopy</strong></p>
      <ul>
        <li>ให้ผู้ป่วยนอนพักบนเตียงประมาณ 1–2 ชั่วโมง หรือจนกว่าจะรู้สึกตัวดี</li>
        <li>สังเกตอาการผิดปกติที่อาจเกิดขึ้น เช่น ปวดท้อง ท้องแข็ง แน่นอึดอัดท้องมาก กดเจ็บ มีไข้สูง อาเจียน</li>
        <li>สังเกตอุจจาระ อาจมีเลือดปนมาบ้าง ถ้ามีเลือดออกมากผิดปกติให้รายงานแพทย์</li>
        <li>สังเกตอาการเจ็บหน้าอก หัวใจเต้นแรงและเร็ว หายใจลำบาก แสบยอดอกรุนแรง ภาวะขาดน้ำ ผู้ป่วยอาจมีภาวะหัวใจล้มเหลวได้ — เป็นสัญญาณอันตรายที่ต้องรีบแจ้งแพทย์ทันที</li>
        <li>นัดให้ผู้ป่วยมาพบแพทย์ตามนัด โดยเฉพาะในรายที่มีการส่งชิ้นเนื้อตรวจ เพื่อฟังผลชิ้นเนื้อ</li>
        <li>เมื่อแพทย์อนุญาตให้กลับบ้านได้ ควรมีผู้ดูแลระหว่างเดินทางกลับ ไม่ควรขับรถเอง โดยเฉพาะผู้ที่ได้รับยาฉีดให้หลับระหว่างการตรวจส่องกล้อง</li>
      </ul>

      <div style="background:#fef2f2;border-left:4px solid #dc2626;padding:12px 16px;border-radius:8px;margin:16px 0">
        <strong>สัญญาณอันตรายที่ต้องรีบแจ้งแพทย์ทันที:</strong> เจ็บหน้าอกรุนแรง หายใจลำบาก มีเลือดออกทางปากหรือทางทวารหนักมากผิดปกติ ปวดท้อง/ท้องแข็งรุนแรง มีไข้สูง หรือกลืนไม่ได้ ผู้ป่วยกลุ่มนี้ต้องได้รับการประเมินจากแพทย์โดยเร็วที่สุด
      </div>

      <h3>7) ทางเลือกอื่นในการวินิจฉัย</h3>
      <p>สำหรับผู้ที่ไม่สามารถหรือไม่สะดวกเข้ารับการส่องกล้อง มีทางเลือกอื่น ได้แก่ การตรวจวินิจฉัยโดยการทำ UGI Study (สำหรับทางเดินอาหารส่วนบน) และการตรวจวินิจฉัยโดยการกลืนแป้ง (Barium Enema) หรือ CT Colonography (สำหรับทางเดินอาหารส่วนล่าง) อย่างไรก็ตาม วิธีเหล่านี้ไม่สามารถตัดชิ้นเนื้อส่งตรวจหรือรักษาไปพร้อมกันได้เหมือนการส่องกล้อง</p>
    `,
    quiz: [
      { q: 'การส่องกล้องตรวจทางเดินอาหารส่วนบน (Gastroscopy) ตรวจตั้งแต่บริเวณใดถึงบริเวณใด?', options: ['หลอดอาหารถึงลำไส้เล็กส่วนต้น (Duodenum)', 'กระเพาะอาหารถึงลำไส้ใหญ่', 'ทวารหนักถึงลำไส้ตรง', 'ปากถึงหลอดอาหารเท่านั้น'], answer: 0 },
      { q: 'กล้องที่ใช้ในการทำ Colonoscopy มีขนาดเส้นผ่านศูนย์กลางและความยาวประมาณเท่าใด?', options: ['0.8-1 มม. ยาว 50 ซม.', '10-13 มม. ยาว 160-180 ซม.', '5-8 มม. ยาว 100 ซม.', '20-25 มม. ยาว 200 ซม.'], answer: 1 },
      { q: 'ข้อใดเป็นข้อบ่งชี้ของการทำ Gastroscopy?', options: ['ถ่ายอุจจาระมีมูกหรือมีเลือด', 'ถ่ายอุจจาระผิดปกติในผู้สูงอายุ', 'อาการกลืนลำบาก หรือกลืนแล้วเจ็บ', 'มีประวัติครอบครัวเป็นมะเร็งลำไส้'], answer: 2 },
      { q: 'ข้อใดเป็นข้อบ่งชี้ของการทำ Colonoscopy?', options: ['กลืนลำบาก', 'อาการของโรคกรดไหลย้อน', 'อาเจียนติดต่อกันไม่ทราบสาเหตุ', 'ถ่ายอุจจาระผิดปกติ บางครั้งท้องผูก บางครั้งท้องเสีย'], answer: 3 },
      { q: 'สัญญาณเตือนที่ควรพบแพทย์เพื่อพิจารณาตรวจคัดกรองมะเร็งลำไส้ใหญ่ตามที่โรงพยาบาลระบุคือข้อใด?', options: ['ปวดท้อง แน่นท้อง ท้องอืดบ่อย ร่วมกับน้ำหนักลด', 'ปวดศีรษะเรื้อรัง', 'ปวดข้อตามร่างกาย', 'ผื่นคันตามผิวหนัง'], answer: 0 },
      { q: 'ก่อนเข้ารับการส่องกล้อง ผู้ป่วยต้องลงนามในเอกสารใด?', options: ['ใบรับรองแพทย์', 'ใบยินยอมรับการรักษา (Consent Form)', 'ใบเบิกค่ารักษาพยาบาล', 'ใบนัดหมายแพทย์'], answer: 1 },
      { q: 'หากผู้ป่วยอายุต่ำกว่า 20 ปี ต้องเข้ารับการส่องกล้อง ต้องมีการดำเนินการใดเพิ่มเติม?', options: ['ไม่ต้องมีการยินยอมใดๆ เพิ่มเติม', 'ต้องรอจนอายุครบ 20 ปี', 'ให้ผู้ปกครองลงนามอนุญาตในใบยินยอมการรักษาด้วย', 'ให้แพทย์ 2 ท่านเซ็นยินยอมแทน'], answer: 2 },
      { q: 'ระหว่างการส่องกล้อง แพทย์มักให้ยาชนิดใดแก่ผู้ป่วยเพื่อลดปวดและคลายกังวล?', options: ['ยาปฏิชีวนะ', 'ยาลดกรด', 'ยาระบาย', 'ยานอนหลับที่ให้โดยการฉีดยา'], answer: 3 },
      { q: 'โอกาสเกิดภาวะแทรกซ้อนจากการทำ Gastroscopy อยู่ที่ประมาณเท่าใด?', options: ['ไม่เกิน 0.1% (1 ใน 1,000-10,000)', 'ประมาณ 10%', 'ประมาณ 25%', 'ประมาณ 50%'], answer: 0 },
      { q: 'ภาวะแทรกซ้อนที่อาจพบได้จากการทำ Colonoscopy โดยเฉพาะเมื่อมีการตัดติ่งเนื้อคือข้อใด?', options: ['ตาบอด', 'เลือดออกหรือลำไส้รั่ว', 'หูหนวก', 'ผมร่วง'], answer: 1 },
      { q: 'ก่อนทำ Gastroscopy ผู้ป่วยควรงดน้ำและอาหารอย่างน้อยกี่ชั่วโมง?', options: ['1 ชั่วโมง', '3 ชั่วโมง', '6 ชั่วโมง', '24 ชั่วโมง'], answer: 2 },
      { q: 'หากผู้ป่วยรับประทานยาละลายลิ่มเลือด เช่น aspirin, warfarin ก่อนทำ Gastroscopy ควรงดยาก่อนตรวจอย่างน้อยกี่วัน?', options: ['1 วัน', '3 วัน', 'ไม่ต้องงด', '7 วัน'], answer: 3 },
      { q: 'การเตรียมตัวก่อนทำ Colonoscopy ข้อใดถูกต้อง?', options: ['หลีกเลี่ยงอาหารกากใยสูงและรับประทานอาหารอ่อนก่อนตรวจ 1-2 วัน', 'รับประทานอาหารกากใยสูงก่อนตรวจ 1-2 วัน', 'ไม่ต้องเตรียมลำไส้ใดๆ', 'ดื่มน้ำอัดลมก่อนตรวจเพื่อล้างลำไส้'], answer: 0 },
      { q: 'ยาที่ใช้เตรียมลำไส้ก่อนทำ Colonoscopy ตามเอกสารของโรงพยาบาลคือข้อใด?', options: ['Paracetamol', 'Picoprep/Niflec/Swift', 'Amoxicillin', 'Omeprazole'], answer: 1 },
      { q: 'ก่อนเข้ารับการส่องกล้อง หากผู้ป่วยใส่ฟันปลอมหรือ contact lens ควรทำอย่างไร?', options: ['ใส่ไว้ตามปกติไม่ต้องถอด', 'ถอดหลังจากส่องกล้องเสร็จ', 'แจ้งเจ้าหน้าที่เพื่อถอดออกก่อนการส่องกล้อง', 'ไม่เกี่ยวข้องกับการส่องกล้อง'], answer: 2 },
      { q: 'หลังทำ Gastroscopy ผู้ป่วยควรงดน้ำและอาหารจนกว่าจะมีอาการใดหายไป?', options: ['อาการปวดศีรษะ', 'อาการง่วงนอน', 'อาการหิว', 'อาการชาในลำคอ'], answer: 3 },
      { q: 'หลังทำ Gastroscopy เมื่ออาการชาในลำคอหายไปแล้ว ควรทำอย่างไรก่อนดื่มน้ำหรือรับประทานอาหาร?', options: ['ทดลองจิบน้ำก่อน ถ้าไม่สำลักจึงดื่มน้ำและทานอาหารอ่อน', 'ดื่มน้ำอัดลมทันที', 'รับประทานอาหารมื้อหนักทันที', 'นอนหลับพักผ่อนอย่างเดียวโดยไม่ทานอะไร'], answer: 0 },
      { q: 'อาการใดหลังทำ Colonoscopy ที่ถือเป็นสัญญาณอันตรายต้องรีบแจ้งแพทย์ทันที?', options: ['ท้องอืดเล็กน้อย', 'เจ็บหน้าอก หัวใจเต้นแรงและเร็ว หายใจลำบาก', 'ง่วงนอนจากยาที่ได้รับ', 'หิวน้ำเล็กน้อย'], answer: 1 },
      { q: 'หลังทำ Colonoscopy และแพทย์อนุญาตให้กลับบ้านได้ ผู้ป่วยที่ได้รับยาฉีดให้หลับระหว่างตรวจควรปฏิบัติตัวอย่างไร?', options: ['ขับรถกลับบ้านได้ตามปกติ', 'สามารถทำงานหนักได้ทันที', 'ควรมีผู้ดูแลระหว่างเดินทางกลับ ไม่ควรขับรถเอง', 'ไม่มีข้อจำกัดใดๆ'], answer: 2 },
      { q: 'สำหรับผู้ที่ไม่สะดวกเข้ารับการส่องกล้องทางเดินอาหารส่วนล่าง มีทางเลือกอื่นในการวินิจฉัยคือข้อใด?', options: ['การตรวจเลือดทั่วไป', 'การตรวจปัสสาวะ', 'การเอกซเรย์ปอด', 'การกลืนแป้ง (Barium Enema) หรือ CT Colonography'], answer: 3 }
    ]
  },

  {
    id: 'c10',
    title: 'วัคซีนในผู้ใหญ่และผู้สูงอายุ: คุณสมบัติ วิธีฉีด ตารางนัด และการซักประวัติแพ้',
    desc: '',
    thumbnail: 'https://raw.github.com/Kung54150/Med-LMS/main/Vaccine.jpg',
    category: 'Job Training',
    publishAt: '2026-08-27 21:00',
    type: 'article',
    reference: [
      'สมาคมโรคติดเชื้อแห่งประเทศไทย. (2569). คำแนะนำการให้วัคซีนป้องกันโรคสำหรับผู้ใหญ่และผู้สูงอายุ ปี พ.ศ. 2569.',
      'Advisory Committee on Immunization Practices (ACIP), CDC. Recommended Adult Immunization Schedule.',
      'หลักการฉีดยาเข้ากล้ามเนื้อ (Intramuscular Injection Technique) และการเฝ้าระวังปฏิกิริยาแพ้รุนแรงหลังฉีดวัคซีน (Anaphylaxis after Immunization) — มาตรฐานการพยาบาลทั่วไป',
      'โรงพยาบาลเอกชัย. เว็บไซต์ศูนย์วัคซีน: วัคซีนไข้หวัดใหญ่ (ekachaihospital.com/th/influvaccine), วัคซีนพิษสุนัขบ้า (ekachaihospital.com/th/rabies), วัคซีน RSV ในหญิงตั้งครรภ์ (ekachaihospital.com/th/rsv-pregnant), วัคซีนงูสวัด Shingrix (ekachaihospital.com/th/shingrix), วัคซีนไข้เลือดออก (ekachaihospital.com/th/denge).'
    ],
    content: `
      <figure style="margin:0 0 18px;text-align:center">
        <img src="https://raw.github.com/Kung54150/Med-LMS/main/Vaccine.jpg" alt="ภาพโปรโมทวัคซีนป้องกันไข้หวัดใหญ่ 4 สายพันธุ์ ปี 2026 โรงพยาบาลเอกชัย" style="width:100%;max-width:700px;height:auto;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.15);display:block;margin:0 auto">
        <figcaption style="font-size:13px;color:#6b7280;margin-top:8px">
          ภาพที่ 1 ภาพประชาสัมพันธ์วัคซีนป้องกันไข้หวัดใหญ่ 4 สายพันธุ์ ปี 2026 (ที่มา: เว็บไซต์โรงพยาบาลเอกชัย)
        </figcaption>
      </figure>

      <p>บทเรียนนี้สรุป<strong>ความรู้พื้นฐานเรื่องวัคซีนในผู้ใหญ่และผู้สูงอายุ</strong> สำหรับบุคลากรที่ปฏิบัติงานเกี่ยวข้องกับการให้วัคซีน ครอบคลุมคุณสมบัติและข้อบ่งชี้ของวัคซีนตามกลุ่มอายุ วิธีการฉีดที่ถูกต้อง ตารางนัดฉีดเข็มถัดไปและการฉีดกระตุ้น ผลข้างเคียงที่อาจพบ และหลักการซักประวัติ/เฝ้าระวังอาการแพ้ เพื่อความปลอดภัยสูงสุดของผู้รับบริการ</p>

      <div style="background:#fffbeb;border-left:4px solid #f59e0b;padding:12px 16px;border-radius:8px;margin:16px 0">
        <strong>ข้อควรทราบ:</strong> เนื้อหานี้เป็นความรู้ทั่วไปเพื่อการทบทวน ไม่ใช่คำสั่งการรักษาเฉพาะราย การตัดสินใจเลือกชนิดวัคซีน ขนาด และความเหมาะสมในผู้ป่วยแต่ละรายต้องอยู่ในดุลพินิจของแพทย์เสมอ พยาบาล/เจ้าหน้าที่มีบทบาทในการซักประวัติ คัดกรอง เตรียมความพร้อม และเฝ้าระวังอาการหลังฉีดตามแนวทางที่โรงพยาบาลกำหนด
      </div>

      <h3>1) คุณสมบัติและข้อบ่งชี้ของวัคซีนตามกลุ่มอายุ</h3>
      <p>การเลือกวัคซีนในผู้ใหญ่พิจารณาจาก <strong>อายุ โรคประจำตัว ความเสี่ยงเฉพาะบุคคล และประวัติวัคซีนเดิม</strong> เป็นหลัก โดยสรุปภาพรวมตามช่วงอายุได้ดังนี้</p>
      <table style="width:100%;border-collapse:collapse;margin:12px 0">
        <thead>
          <tr style="background:#f0fdfa">
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ช่วงอายุ</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">วัคซีนที่ควรพิจารณา</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="border:1px solid #d1d5db;padding:8px">18–26 ปี</td><td style="border:1px solid #d1d5db;padding:8px">MMR, HPV, ไวรัสตับอักเสบบี, บาดทะยัก-คอตีบ-ไอกรน (Tdap)</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">27–49 ปี</td><td style="border:1px solid #d1d5db;padding:8px">ไข้หวัดใหญ่ (ปีละครั้ง), โควิด-19, HPV (ประเมินเป็นรายบุคคล)</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">50–64 ปี</td><td style="border:1px solid #d1d5db;padding:8px">ไข้หวัดใหญ่, งูสวัด (Shingles), นิวโมค็อกคัส, RSV (พิจารณาในผู้มีโรคเรื้อรัง)</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">65 ปีขึ้นไป</td><td style="border:1px solid #d1d5db;padding:8px">ไข้หวัดใหญ่, โควิด-19, งูสวัด, นิวโมค็อกคัส</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">75 ปีขึ้นไป</td><td style="border:1px solid #d1d5db;padding:8px">เพิ่มวัคซีน RSV เป็นพิเศษในกลุ่มอายุนี้</td></tr>
        </tbody>
      </table>
      <p><strong>ข้อควรระวังเฉพาะกลุ่ม:</strong></p>
      <ul>
        <li><strong>หญิงตั้งครรภ์:</strong> ห้ามให้วัคซีนชนิดเชื้อเป็น (live vaccine) เช่น MMR, อีสุกอีใส, ไข้เลือดออก</li>
        <li><strong>ผู้มีภาวะภูมิคุ้มกันบกพร่อง:</strong> ต้องให้แพทย์ประเมินความเหมาะสมก่อนทุกครั้ง ไม่ควรเลือกวัคซีนเอง</li>
        <li>ควรตรวจสอบ<strong>ประวัติวัคซีนเดิม</strong>ของผู้ป่วยก่อนเสมอ เพราะสำคัญกว่าการเริ่มฉีดใหม่ทั้งหมด</li>
        <li>สามารถฉีดวัคซีนหลายชนิดในวันเดียวกันได้ โดยฉีด<strong>คนละตำแหน่ง</strong></li>
      </ul>

      <h3>2) วิธีการฉีดวัคซีน</h3>
      <p><strong>การฉีดเข้ากล้ามเนื้อ (Intramuscular, IM)</strong> เป็นวิธีหลักที่ใช้กับวัคซีนส่วนใหญ่ในผู้ใหญ่ เช่น ไข้หวัดใหญ่ บาดทะยัก-คอตีบ-ไอกรน นิวโมค็อกคัส งูสวัด โควิด-19 และ RSV</p>
      <ul>
        <li><strong>ตำแหน่งฉีดมาตรฐาน:</strong> กล้ามเนื้อต้นแขน (deltoid muscle)</li>
        <li><strong>มุมเข็ม:</strong> 90 องศากับผิวหนัง</li>
        <li><strong>ขนาดเข็มทั่วไปในผู้ใหญ่:</strong> ประมาณ 22–25G ความยาวเข็ม 1–1.5 นิ้ว ปรับตามปริมาณมวลกล้ามเนื้อ/ไขมันของผู้ป่วยแต่ละราย</li>
        <li>ในผู้สูงอายุที่กล้ามเนื้อฝ่อลีบมาก ควรประเมินความหนาของชั้นไขมันและกล้ามเนื้อก่อนเลือกความยาวเข็มที่เหมาะสม เพื่อให้ยาเข้าสู่ชั้นกล้ามเนื้อจริง ไม่ตื้นหรือลึกเกินไป</li>
      </ul>
      <p><strong>การฉีดเข้าใต้ผิวหนัง (Subcutaneous, SC)</strong> ใช้กับวัคซีนบางชนิด เช่น <strong>MMR และวัคซีนอีสุกอีใส (Varicella)</strong> โดยฉีดในมุมประมาณ 45 องศา บริเวณต้นแขนด้านนอกหรือหน้าท้อง</p>

      <h3>3) ตารางนัดฉีดเข็มถัดไปและการฉีดกระตุ้น (Booster)</h3>
      <table style="width:100%;border-collapse:collapse;margin:12px 0">
        <thead>
          <tr style="background:#f0fdfa">
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">วัคซีน</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">วิธีฉีด</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ความถี่ในการฉีดกระตุ้น</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="border:1px solid #d1d5db;padding:8px">ไข้หวัดใหญ่</td><td style="border:1px solid #d1d5db;padding:8px">IM</td><td style="border:1px solid #d1d5db;padding:8px">ฉีดกระตุ้นปีละ 1 ครั้ง</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">บาดทะยัก-คอตีบ-ไอกรน (Tdap)</td><td style="border:1px solid #d1d5db;padding:8px">IM</td><td style="border:1px solid #d1d5db;padding:8px">ฉีดกระตุ้นทุก 10 ปี</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">นิวโมค็อกคัส</td><td style="border:1px solid #d1d5db;padding:8px">IM</td><td style="border:1px solid #d1d5db;padding:8px">พิจารณาจำนวนเข็มตามประวัติวัคซีนเดิม ต้องประเมินเป็นรายบุคคล</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">งูสวัด</td><td style="border:1px solid #d1d5db;padding:8px">IM</td><td style="border:1px solid #d1d5db;padding:8px">พิจารณาตามชนิดวัคซีนและประวัติการได้รับมาก่อน</td></tr>
        </tbody>
      </table>
      <p style="font-size:13px;color:#6b7280">หมายเหตุ: วัคซีนไม่มีการฉีดเข้าหลอดเลือดดำ (IV) — ใช้เฉพาะการฉีดเข้ากล้ามเนื้อ (IM) หรือใต้ผิวหนัง (SC) เท่านั้น</p>
      <p>หลักสำคัญ: <strong>ให้ตรวจสอบประวัติวัคซีนเดิมของผู้ป่วยก่อนนัดเข็มถัดไปทุกครั้ง</strong> เพื่อกำหนดระยะห่างที่ถูกต้องและหลีกเลี่ยงการฉีดซ้ำหรือขาดเข็มที่จำเป็น หากผู้ป่วยมีไข้สูงเฉียบพลันในวันนัด ควร<strong>เลื่อนนัดฉีดออกไปจนกว่าอาการจะดีขึ้น</strong> ไม่ฝืนฉีดตามกำหนดเดิม</p>

      <h3>4) ผลข้างเคียงที่อาจพบหลังฉีดวัคซีน</h3>
      <ul>
        <li><strong>เฉพาะที่ (local):</strong> ปวด บวม แดง บริเวณที่ฉีด — พบบ่อยที่สุด มักหายเองภายใน 1–2 วัน</li>
        <li><strong>ทั่วร่างกาย (systemic):</strong> ไข้ต่ำๆ ปวดเมื่อยตามตัว อ่อนเพลีย ปวดศีรษะ — พบได้บ่อย ไม่รุนแรง</li>
        <li><strong>รุนแรง (พบน้อยมาก):</strong> ปฏิกิริยาแพ้รุนแรง (Anaphylaxis) ซึ่งต้องได้รับการรักษาทันที</li>
      </ul>

      <h3>5) การซักประวัติอาการแพ้และการเฝ้าระวังหลังฉีดวัคซีน</h3>
      <p><strong>ก่อนฉีดวัคซีนทุกครั้ง</strong> สิ่งแรกที่ต้องซักประวัติคือ <strong>ประวัติการแพ้วัคซีนหรือส่วนประกอบของวัคซีนในครั้งก่อน</strong> รวมถึงประวัติแพ้ยา แพ้อาหาร (เช่น ไข่ สำหรับวัคซีนบางชนิด) และโรคประจำตัวที่อาจเป็นข้อห้าม</p>
      <p><strong>หลังฉีดวัคซีน</strong> ให้ผู้ป่วยอยู่สังเกตอาการที่สถานพยาบาล <strong>15–30 นาที</strong> เพื่อเฝ้าระวังปฏิกิริยาแพ้เฉียบพลัน</p>
      <p><strong>อาการที่บ่งชี้ Anaphylaxis</strong> ได้แก่ หายใจลำบาก เสียงหวีด บวมที่ใบหน้า/ริมฝีปาก/ลำคอ ผื่นลมพิษทั่วตัว ความดันโลหิตตก ใจสั่น หน้ามืด หมดสติ — หากพบอาการเหล่านี้ ต้อง<strong>ให้ Epinephrine (Adrenaline) ฉีดเข้ากล้ามเนื้อทันที</strong> เป็นยาฉุกเฉินอันดับแรก พร้อมเรียกทีมช่วยเหลือฉุกเฉินและแจ้งแพทย์โดยเร็วที่สุด</p>

      <div style="background:#fef2f2;border-left:4px solid #dc2626;padding:12px 16px;border-radius:8px;margin:16px 0">
        <strong>บทบาทของพยาบาล/เจ้าหน้าที่:</strong> เตรียมอุปกรณ์ฉุกเฉินและ Epinephrine ให้พร้อมใช้งานเสมอในจุดให้บริการวัคซีน ทำการซักประวัติแพ้และคัดกรองข้อห้ามก่อนฉีดทุกราย เฝ้าสังเกตอาการหลังฉีดตามระยะเวลาที่กำหนด และรายงานแพทย์ทันทีหากพบอาการผิดปกติ การตัดสินใจรักษาขั้นสุดท้ายยังคงอยู่ในดุลพินิจของแพทย์
      </div>

      <h3>6) วัคซีนที่ศูนย์วัคซีน โรงพยาบาลเอกชัย ให้บริการในผู้ใหญ่และผู้สูงอายุ</h3>
      <p>สรุปวัคซีนที่ศูนย์วัคซีนของโรงพยาบาลให้บริการ พร้อมข้อบ่งชี้และตารางฉีดโดยสังเขป เพื่อให้บุคลากรใช้แนะนำผู้รับบริการเบื้องต้นได้ถูกต้อง (ข้อมูลอ้างอิงจากเว็บไซต์โรงพยาบาลเอกชัย ณ ช่วงเวลาที่รวบรวม)</p>
      <table style="width:100%;border-collapse:collapse;margin:12px 0">
        <thead>
          <tr style="background:#f0fdfa">
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">วัคซีน</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">กลุ่มเป้าหมาย / ข้อบ่งชี้</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">วิธีฉีด</th>
            <th style="border:1px solid #d1d5db;padding:8px;text-align:left">ตารางฉีดโดยสังเขป</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="border:1px solid #d1d5db;padding:8px">ไข้หวัดใหญ่ 4 สายพันธุ์</td><td style="border:1px solid #d1d5db;padding:8px">ผู้ใหญ่ทั่วไป (เด็กอายุต่ำกว่า 7 ปี แนะนำให้พบแพทย์ประเมินก่อน)</td><td style="border:1px solid #d1d5db;padding:8px">IM</td><td style="border:1px solid #d1d5db;padding:8px">ฉีดปีละ 1 ครั้ง (เข็มเดียว ไม่มีระยะห่างเข็มถัดไปในปีเดียวกัน)</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">พิษสุนัขบ้า (Rabies) แบบก่อนสัมผัสเชื้อ</td><td style="border:1px solid #d1d5db;padding:8px">ผู้ที่ต้องอยู่ใกล้ชิดสัตว์เลี้ยงลูกด้วยนม (สุนัข แมว กระต่าย กระรอก หนู ลิง ค้างคาว)</td><td style="border:1px solid #d1d5db;padding:8px">IM</td><td style="border:1px solid #d1d5db;padding:8px">2 เข็ม: เข็มที่ 1 วันที่ 0 และเข็มที่ 2 ห่างจากเข็มแรก 7 วัน (ระยะห่างขั้นต่ำ 7 วัน) หากมาฉีดเข็มที่ 2 ช้ากว่ากำหนด ไม่ต้องเริ่มคอร์สใหม่ ฉีดต่อได้ทันทีที่มาพบแพทย์</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">RSV</td><td style="border:1px solid #d1d5db;padding:8px">หญิงตั้งครรภ์ช่วง 24-36 สัปดาห์ (เพื่อป้องกัน RSV ในทารกแรกเกิดถึงอายุประมาณ 6 เดือน) และผู้สูงอายุ 60 ปีขึ้นไป</td><td style="border:1px solid #d1d5db;padding:8px">IM</td><td style="border:1px solid #d1d5db;padding:8px">1 เข็ม (เข็มเดียว ไม่มีเข็มกระตุ้นตามคำแนะนำปัจจุบัน)</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">งูสวัด (Shingrix)</td><td style="border:1px solid #d1d5db;padding:8px">ผู้ใหญ่อายุ 50 ปีขึ้นไป หรือผู้มีภาวะภูมิคุ้มกันบกพร่อง (ฉีดได้ทั้งผู้ที่เคยและไม่เคยเป็นอีสุกอีใส)</td><td style="border:1px solid #d1d5db;padding:8px">IM</td><td style="border:1px solid #d1d5db;padding:8px">2 เข็ม: เข็มที่ 2 ห่างจากเข็มแรก 2-6 เดือน (ผู้มีภาวะภูมิคุ้มกันบกพร่องอาจฉีดเข็มที่ 2 เร็วขึ้นได้ที่ 1-2 เดือน แต่ต้องห่างจากเข็มแรกไม่น้อยกว่า 4 สัปดาห์) หากมาช้ากว่ากำหนด ไม่ต้องเริ่มคอร์สใหม่ ฉีดเข็มที่ 2 ต่อได้ทันที</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">ไข้เลือดออก (Dengue)</td><td style="border:1px solid #d1d5db;padding:8px">อายุ 4-60 ปี ทั้งผู้ที่เคยและไม่เคยติดเชื้อไข้เลือดออกมาก่อน</td><td style="border:1px solid #d1d5db;padding:8px">SC</td><td style="border:1px solid #d1d5db;padding:8px">2 เข็ม: เข็มที่ 2 ห่างจากเข็มแรกอย่างน้อย 3 เดือน (ระยะห่างขั้นต่ำตามกำหนด ไม่ควรฉีดเร็วกว่านี้)</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">นิวโมค็อกคัสชนิดคอนจูเกต 20 สายพันธุ์ (Prevnar 20)</td><td style="border:1px solid #d1d5db;padding:8px">ผู้ใหญ่และผู้สูงอายุกลุ่มเสี่ยงตามดุลพินิจแพทย์ (ดูรายละเอียดกลุ่มเป้าหมายในหัวข้อที่ 1)</td><td style="border:1px solid #d1d5db;padding:8px">IM</td><td style="border:1px solid #d1d5db;padding:8px">โดยทั่วไปฉีดเข็มเดียวในผู้ใหญ่ที่ไม่เคยได้รับวัคซีนนิวโมค็อกคัสมาก่อน (จำนวนเข็มขึ้นกับประวัติวัคซีนเดิม ตามคำแนะนำแพทย์)</td></tr>
          <tr><td style="border:1px solid #d1d5db;padding:8px">ไวรัสตับอักเสบบี (Hepatitis B)</td><td style="border:1px solid #d1d5db;padding:8px">ผู้ใหญ่ที่ยังไม่มีภูมิคุ้มกันหรือไม่เคยได้รับวัคซีนครบชุดมาก่อน โดยเฉพาะกลุ่มเสี่ยงสัมผัสเลือด/สารคัดหลั่ง</td><td style="border:1px solid #d1d5db;padding:8px">IM</td><td style="border:1px solid #d1d5db;padding:8px">3 เข็ม ตามสูตร 0, 1, 6 เดือน: เข็มที่ 2 ห่างจากเข็มแรกอย่างน้อย 1 เดือน และเข็มที่ 3 ห่างจากเข็มที่ 2 อย่างน้อย 8 สัปดาห์ และห่างจากเข็มแรกอย่างน้อย 4 เดือน หากมาช้ากว่ากำหนด ไม่ต้องเริ่มคอร์สใหม่ ฉีดต่อจากเข็มล่าสุดได้ทันที</td></tr>
        </tbody>
      </table>
      <p>หลักทั่วไปสำหรับวัคซีนที่ต้องฉีดมากกว่า 1 เข็ม: <strong>ไม่ควรฉีดเร็วกว่าระยะห่างขั้นต่ำที่กำหนดของวัคซีนแต่ละชนิด</strong> แต่หากผู้รับบริการมาฉีดเข็มถัดไปช้ากว่ากำหนด <strong>ไม่จำเป็นต้องเริ่มคอร์สวัคซีนใหม่ตั้งแต่เข็มแรก</strong> สามารถฉีดต่อจากเข็มล่าสุดที่เคยได้รับได้ทันที ราคาและโปรโมชั่นของวัคซีนแต่ละชนิดเปลี่ยนแปลงได้ตามประกาศของโรงพยาบาล จึงควรตรวจสอบราคาล่าสุดกับศูนย์วัคซีนก่อนแจ้งผู้รับบริการทุกครั้ง</p>
    `,
    quiz: [
      { q: 'ควรฉีดวัคซีนไข้หวัดใหญ่บ่อยเพียงใด?', options: ['ปีละ 1 ครั้ง ทุกปี', 'ทุก 2 ปี', 'ฉีดครั้งเดียวตลอดชีวิต', 'ทุก 5 ปี'], answer: 0 },
      { q: 'วัคซีนงูสวัด (Shingles) แนะนำเริ่มพิจารณาตั้งแต่อายุเท่าใด?', options: ['30 ปี', '50 ปีขึ้นไป', '70 ปีขึ้นไป', '18 ปี'], answer: 1 },
      { q: 'วัคซีน RSV มีคำแนะนำเพิ่มเติมเป็นพิเศษในกลุ่มอายุใด?', options: ['18-26 ปี', '27-49 ปี', '75 ปีขึ้นไป', '50-64 ปี'], answer: 2 },
      { q: 'วัคซีนชนิดใดที่ "ห้าม" ให้ในหญิงตั้งครรภ์?', options: ['วัคซีนไข้หวัดใหญ่ชนิดเชื้อตาย', 'วัคซีนบาดทะยัก', 'วัคซีนตับอักเสบบี', 'วัคซีน MMR (เชื้อเป็น)'], answer: 3 },
      { q: 'ตำแหน่งมาตรฐานสำหรับฉีดวัคซีนเข้ากล้ามเนื้อ (IM) ในผู้ใหญ่คือส่วนใด?', options: ['กล้ามเนื้อต้นแขน (deltoid)', 'กล้ามเนื้อสะโพก (dorsogluteal)', 'กล้ามเนื้อต้นขาด้านหน้า (vastus lateralis) เท่านั้น', 'ใต้ผิวหนังหน้าท้อง'], answer: 0 },
      { q: 'มุมเข็มที่ใช้ในการฉีดวัคซีนเข้ากล้ามเนื้อ (IM) ควรเป็นเท่าใด?', options: ['15 องศา', '90 องศา', '45 องศา', '30 องศา'], answer: 1 },
      { q: 'วัคซีนชนิดใดต่อไปนี้ที่ฉีดเข้าใต้ผิวหนัง (Subcutaneous)?', options: ['วัคซีนไข้หวัดใหญ่', 'วัคซีนบาดทะยัก-คอตีบ-ไอกรน (Tdap)', 'MMR และวัคซีนอีสุกอีใส', 'วัคซีนนิวโมค็อกคัส'], answer: 2 },
      { q: 'ก่อนฉีดวัคซีนทุกครั้ง สิ่งแรกที่ต้องซักประวัติคืออะไร?', options: ['น้ำหนักตัวผู้ป่วย', 'อาชีพของผู้ป่วย', 'หมู่เลือด', 'ประวัติแพ้วัคซีนหรือส่วนประกอบของวัคซีนครั้งก่อน'], answer: 3 },
      { q: 'หลังฉีดวัคซีน ควรให้ผู้ป่วยอยู่สังเกตอาการที่สถานพยาบาลนานเท่าใด?', options: ['15-30 นาที', '5 นาที', '2 ชั่วโมง', 'ไม่จำเป็นต้องสังเกตอาการ'], answer: 0 },
      { q: 'อาการใดต่อไปนี้บ่งชี้ภาวะ Anaphylaxis?', options: ['ปวดเมื่อยตัวเล็กน้อย', 'หายใจลำบาก บวมที่ใบหน้า/ลำคอ ความดันโลหิตตก', 'ปวดบริเวณที่ฉีดเล็กน้อย', 'ง่วงนอน'], answer: 1 },
      { q: 'หากพบผู้ป่วยมีภาวะ Anaphylaxis หลังฉีดวัคซีน ยาฉุกเฉินอันดับแรกที่ต้องให้คือ?', options: ['Paracetamol', 'Antihistamine ชนิดรับประทาน', 'Epinephrine (Adrenaline) ฉีดเข้ากล้ามเนื้อ', 'Antibiotic'], answer: 2 },
      { q: 'ผลข้างเคียงเฉพาะที่ (local) ที่พบบ่อยที่สุดหลังฉีดวัคซีนคืออะไร?', options: ['ผมร่วง', 'ท้องเสียรุนแรง', 'ตาพร่ามัว', 'ปวด บวม แดง บริเวณที่ฉีด'], answer: 3 },
      { q: 'ผลข้างเคียงทั่วร่างกาย (systemic) ที่พบบ่อยหลังฉีดวัคซีนคืออะไร?', options: ['ไข้ต่ำๆ ปวดเมื่อยตามตัว อ่อนเพลีย', 'ตับวายเฉียบพลัน', 'ไตวาย', 'หัวใจหยุดเต้น'], answer: 0 },
      { q: 'วัคซีนนิวโมค็อกคัสมีความสำคัญมากในกลุ่มใด?', options: ['เด็กวัยเรียนสุขภาพแข็งแรง', 'ผู้สูงอายุ 65 ปีขึ้นไปหรือผู้มีโรคเรื้อรัง', 'นักกีฬาอาชีพ', 'หญิงวัยเจริญพันธุ์ที่ไม่มีโรคประจำตัว'], answer: 1 },
      { q: 'วัคซีนบาดทะยัก-คอตีบ-ไอกรน (Tdap) ควรฉีดกระตุ้นทุกกี่ปี?', options: ['ทุก 1 ปี', 'ทุก 5 ปี', 'ทุก 10 ปี', 'ฉีดครั้งเดียวตลอดชีวิต'], answer: 2 },
      { q: 'หากผู้ป่วยมีไข้สูงเฉียบพลันในวันที่มาฉีดวัคซีนตามนัด ควรทำอย่างไร?', options: ['ฉีดตามนัดทันที', 'ลดขนาดวัคซีนลงครึ่งหนึ่ง', 'ให้ยาลดไข้แล้วฉีดทันที', 'เลื่อนนัดฉีดออกไปจนกว่าอาการจะดีขึ้น'], answer: 3 },
      { q: 'การฉีดวัคซีนหลายชนิดในวันเดียวกันสามารถทำได้หรือไม่?', options: ['ได้ โดยฉีดคนละตำแหน่งกัน', 'ทำไม่ได้เด็ดขาด', 'ได้เฉพาะเด็กเท่านั้น', 'ต้องเว้นระยะห่างอย่างน้อย 1 เดือนเสมอ'], answer: 0 },
      { q: 'ก่อนเริ่มวัคซีนชนิดใหม่ สิ่งสำคัญที่ต้องตรวจสอบคืออะไร?', options: ['สีผิวของผู้ป่วย', 'ประวัติการได้รับวัคซีนที่ผ่านมาของผู้ป่วย', 'ส่วนสูงของผู้ป่วย', 'อาชีพของผู้ป่วย'], answer: 1 },
      { q: 'ผู้ป่วยที่มีภาวะภูมิคุ้มกันบกพร่องควรได้รับการดูแลอย่างไรก่อนฉีดวัคซีน?', options: ['เลือกฉีดวัคซีนชนิดเชื้อเป็นได้ตามปกติ', 'ไม่ต้องฉีดวัคซีนใดๆ เลย', 'ให้แพทย์ประเมินความเหมาะสมก่อนทุกครั้ง ไม่ควรเลือกวัคซีนเอง', 'ฉีดวัคซีนทุกชนิดพร้อมกันในครั้งเดียว'], answer: 2 },
      { q: 'เข็มฉีดยาที่ใช้ฉีดวัคซีนเข้ากล้ามเนื้อ (IM) ในผู้ใหญ่ทั่วไปมีขนาดประมาณเท่าใด?', options: ['18G ความยาว 3 นิ้ว', '30G ความยาว 0.5 นิ้ว', '16G ความยาว 2 นิ้ว', '22-25G ความยาว 1-1.5 นิ้ว'], answer: 3 }
    ]
  },



  {
    id: 'c9',
    title: 'การซักประวัติและการดูแลผู้ป่วยเจ็บหน้าอกที่แผนกผู้ป่วยนอกอายุรกรรม ตาม CPG-MSO-001',
    desc: '',
    thumbnail: 'https://raw.github.com/Kung54150/Med-LMS/main/c9-cover.jpg',
    category: 'Job Training',
    publishAt: '2026-08-27 21:00',
    type: 'article',
    reference: [
      'โรงพยาบาลเอกชัย. (2569). CPG-MSO-001 แนวทางการดูแลผู้ป่วยที่มีอาการเจ็บหน้าอก [แนวทางปฏิบัติทางคลินิกภายในโรงพยาบาล].'
    ],
    content: `
      <figure style="margin:0 0 18px;text-align:center">
        <svg viewBox="0 0 700 260" style="width:100%;max-width:700px;height:auto;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.15)" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ปกบทเรียน การดูแลผู้ป่วยเจ็บหน้าอก ตาม CPG-MSO-001">
          <defs>
            <linearGradient id="c9bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#7f1d1d"/>
              <stop offset="55%" stop-color="#b91c1c"/>
              <stop offset="100%" stop-color="#ea580c"/>
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="700" height="260" rx="14" fill="url(#c9bg)"/>
          <circle cx="670" cy="20" r="90" fill="#ffffff" opacity="0.07"/>
          <circle cx="20" cy="245" r="70" fill="#ffffff" opacity="0.07"/>
          <text x="350" y="46" text-anchor="middle" font-size="14.5" fill="#fecaca" font-weight="bold" letter-spacing="1">CPG-MSO-001 &#183; โรงพยาบาลเอกชัย</text>
          <text x="350" y="90" text-anchor="middle" font-size="27" fill="#ffffff" font-weight="bold">ผู้ป่วยเจ็บหน้าอก (Chest Pain)</text>
          <text x="350" y="120" text-anchor="middle" font-size="15.5" fill="#ffe4e6">
            <tspan x="350" dy="0">การซักประวัติ คัดกรอง และดูแลผู้ป่วย</tspan>
            <tspan x="350" dy="20">ที่แผนกผู้ป่วยนอกอายุรกรรม</tspan>
          </text>
          <rect x="265" y="168" width="170" height="30" rx="15" fill="#facc15"/>
          <text x="350" y="188" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#78350f">ฉบับพยาบาล OPD</text>
          <text x="350" y="226" text-anchor="middle" font-size="12.5" fill="#fee2e2">
            <tspan x="350" dy="0">Time is muscle</tspan>
            <tspan x="350" dy="17">เร็วและถูกต้องตั้งแต่จุดคัดกรอง ช่วยชีวิตหัวใจผู้ป่วย</tspan>
          </text>
        </svg>
        <figcaption style="font-size:13px;color:#6b7280;margin-top:8px">
          ภาพที่ 1 ปกบทเรียนการดูแลผู้ป่วยเจ็บหน้าอกตาม CPG-MSO-001
        </figcaption>
      </figure>

      <p>ผู้ป่วยที่มาด้วยอาการ <strong>เจ็บหน้าอก (Chest pain)</strong> ที่แผนกผู้ป่วยนอกอายุรกรรม อาจเป็นสัญญาณเริ่มต้นของ <strong>ภาวะกล้ามเนื้อหัวใจขาดเลือดเฉียบพลัน (Acute Coronary Syndrome, ACS)</strong> ซึ่งเป็นภาวะฉุกเฉินที่ต้องวินิจฉัยและส่งต่อการรักษาอย่างรวดเร็วที่สุด หลักการสำคัญคือ <strong>"Time is muscle"</strong> ยิ่งวินิจฉัยและส่งต่อได้เร็ว กล้ามเนื้อหัวใจยิ่งเสียหายน้อยลง</p>

      <p>โรงพยาบาลเอกชัยได้จัดทำ <strong>CPG-MSO-001 แนวทางการดูแลผู้ป่วยที่มีอาการเจ็บหน้าอก</strong> เพื่อให้บุคลากรทุกจุดบริการปฏิบัติไปในทิศทางเดียวกัน พยาบาลผู้ป่วยนอกอายุรกรรมมีบทบาทสำคัญที่สุดในขั้นตอนแรกของ Flow นี้ ตั้งแต่การซักประวัติคัดกรอง การประสานทำคลื่นไฟฟ้าหัวใจ (EKG) อย่างรวดเร็ว ไปจนถึงการเตรียมความพร้อมก่อนส่งต่อแพทย์และศูนย์ Cath lab</p>

      <div style="background:#fef2f2;border-left:4px solid #dc2626;padding:12px 14px;border-radius:8px;margin:14px 0">
        <strong>ขอบเขตบทบาทพยาบาล:</strong> เนื้อหานี้จัดทำสำหรับพยาบาลผู้ป่วยนอกอายุรกรรมในการ<strong>ซักประวัติ คัดกรอง ประสานงาน และเตรียมความพร้อม</strong>ตาม CPG เท่านั้น <strong>การวินิจฉัยและการตัดสินใจสั่งใช้ยาทุกชนิดเป็นดุลยพินิจของแพทย์ผู้ตรวจเสมอ</strong> พยาบาลมีหน้าที่เตรียมยา/สารน้ำ/Lab ให้พร้อมตามรายการที่ CPG กำหนดไว้ล่วงหน้า เพื่อให้แพทย์สามารถสั่งใช้และรักษาผู้ป่วยได้ทันเวลา
      </div>

      <h4>1. เกณฑ์การคัดกรองผู้ป่วยเจ็บหน้าอก</h4>
      <p>เมื่อผู้ป่วยมาที่จุดซักประวัติ/คัดกรองของแผนกผู้ป่วยนอกอายุรกรรม พยาบาลต้องคัดกรองอาการต่อไปนี้ทุกรายที่มีอาการเจ็บหน้าอก</p>

      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:560px" border="1" cellpadding="8">
          <thead><tr style="background:#fee2e2"><th style="text-align:left;width:28%">หัวข้อคัดกรอง</th><th style="text-align:left">รายละเอียดตาม CPG-MSO-001</th></tr></thead>
          <tbody>
            <tr><td><strong>ลักษณะอาการ (Chest pain)</strong></td><td>เจ็บหน้าอก เจ็บแน่น ๆ ตื้อ ๆ ที่หน้าอกซ้าย กลางอก หรือกลางลิ้นปี่ ลักษณะแน่นคล้ายถูกกดทับ <strong>ร้าวไปคอ กราม แขนทั้งสองข้าง หรือเจ็บทะลุไปหลัง</strong></td></tr>
            <tr><td><strong>กลุ่มอายุที่ต้องคัดกรอง</strong></td><td><strong>ชายอายุมากกว่า 30 ปี และหญิงอายุมากกว่า 40 ปี</strong></td></tr>
            <tr><td><strong>ปัจจัยเสี่ยง (RISK)</strong></td><td>เบาหวาน (DM), ความดันโลหิตสูง (HT), ไขมันในเลือดสูง (DLP), ภาวะอ้วน, สูบบุหรี่</td></tr>
            <tr><td><strong>ประวัติสำคัญ</strong></td><td>เคยได้รับการขยายหลอดเลือดหัวใจมาก่อน</td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:13px;color:#6b7280">หากผู้ป่วยเข้าเกณฑ์ข้างต้นข้อใดข้อหนึ่งหรือมากกว่า พยาบาลต้องดำเนินการตาม Flow นี้ทันที <strong>ไม่รอคิวตามปกติ</strong></p>

      <h4>2. Flow การดูแลผู้ป่วยเจ็บหน้าอก (CPG-MSO-001)</h4>
      <svg viewBox="0 0 780 560" style="width:100%;max-width:780px;height:auto;font-family:inherit;display:block;margin:10px auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ผังการดูแลผู้ป่วยเจ็บหน้าอกตาม CPG-MSO-001">
        <defs><marker id="arrC9" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#475569"/></marker></defs>
        <rect x="0" y="0" width="780" height="560" fill="#f8fafc" rx="10"/>

        <rect x="230" y="14" width="320" height="66" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="390" y="36" text-anchor="middle" font-size="13" font-weight="bold" fill="#78350f">1. คัดกรองอาการเจ็บหน้าอก</text>
        <text x="390" y="54" text-anchor="middle" font-size="11.5" fill="#78350f">อายุเข้าเกณฑ์ + RISK + ลักษณะปวดเข้าได้</text>
        <text x="390" y="70" text-anchor="middle" font-size="11.5" fill="#78350f">+ ประวัติขยายหลอดเลือดหัวใจ</text>

        <line x1="390" y1="80" x2="390" y2="106" stroke="#475569" stroke-width="2" marker-end="url(#arrC9)"/>

        <rect x="250" y="108" width="280" height="50" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="390" y="129" text-anchor="middle" font-size="13" font-weight="bold" fill="#7f1d1d">2. ทำ EKG 12 Lead</text>
        <text x="390" y="147" text-anchor="middle" font-size="12" fill="#7f1d1d">ภายใน 10 นาที</text>

        <line x1="390" y1="158" x2="390" y2="184" stroke="#475569" stroke-width="2" marker-end="url(#arrC9)"/>

        <polygon points="390,186 470,224 390,262 310,224" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
        <text x="390" y="220" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#312e81">ผล EKG</text>
        <text x="390" y="236" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#312e81">เป็นอย่างไร?</text>

        <line x1="310" y1="224" x2="180" y2="224" stroke="#475569" stroke-width="2" marker-end="url(#arrC9)"/>
        <text x="245" y="215" text-anchor="middle" font-size="11.5" fill="#475569" font-weight="bold">EKG ลบ (-)</text>
        <rect x="20" y="196" width="160" height="56" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
        <text x="100" y="218" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#334155">ให้การตรวจรักษา</text>
        <text x="100" y="234" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#334155">ตามดุลยพินิจแพทย์</text>

        <line x1="470" y1="224" x2="600" y2="224" stroke="#475569" stroke-width="2" marker-end="url(#arrC9)"/>
        <text x="535" y="215" text-anchor="middle" font-size="11.5" fill="#475569" font-weight="bold">EKG บวก (+)</text>
        <rect x="602" y="196" width="158" height="56" rx="10" fill="#fecaca" stroke="#b91c1c" stroke-width="2"/>
        <text x="681" y="218" text-anchor="middle" font-size="13" font-weight="bold" fill="#7f1d1d">STEMI</text>
        <text x="681" y="236" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#7f1d1d">(Possible ACS)</text>

        <line x1="681" y1="252" x2="681" y2="278" stroke="#475569" stroke-width="2" marker-end="url(#arrC9)"/>
        <line x1="681" y1="278" x2="390" y2="278" stroke="#475569" stroke-width="2"/>
        <line x1="390" y1="278" x2="390" y2="296" stroke="#475569" stroke-width="2" marker-end="url(#arrC9)"/>

        <rect x="60" y="298" width="660" height="222" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
        <text x="390" y="322" text-anchor="middle" font-size="13.5" font-weight="bold" fill="#9f1239">3. ดำเนินการทันทีตามรายการ Standing Order ของ CPG</text>

        <g font-size="12" fill="#1f2937">
          <rect x="80" y="336" width="310" height="82" rx="8" fill="#ffffff" stroke="#fca5a5"/>
          <text x="235" y="354" text-anchor="middle" font-weight="bold">3.1 เตรียมยา (รอแพทย์ยืนยันสั่งใช้)</text>
          <text x="90" y="372">- ASA 300 mg 1 tab</text>
          <text x="90" y="390">- Plavix 75 mg 4 tab</text>
          <text x="90" y="408">- Xarator 40 mg 1 tab</text>

          <rect x="400" y="336" width="300" height="82" rx="8" fill="#ffffff" stroke="#fca5a5"/>
          <text x="550" y="354" text-anchor="middle" font-weight="bold">3.2 สารน้ำทางหลอดเลือดดำ</text>
          <text x="410" y="378">On IVF LRI 1000 ml KVO</text>

          <rect x="80" y="426" width="310" height="82" rx="8" fill="#ffffff" stroke="#fca5a5"/>
          <text x="235" y="444" text-anchor="middle" font-weight="bold">3.3 ส่ง Lab</text>
          <text x="90" y="462">CBC, BUN, Cr, Electrolyte, Sugar,</text>
          <text x="90" y="480">Trop-T, HbA1C, Lipid profile</text>

          <rect x="400" y="426" width="300" height="82" rx="8" fill="#ffffff" stroke="#fca5a5"/>
          <text x="550" y="444" text-anchor="middle" font-weight="bold">3.4 Monitor O2 saturation</text>
          <text x="410" y="462">O2 sat &lt; 96% &#8594; ให้ O2 cannula 3 LPM</text>
          <text x="410" y="478">O2 sat &#8805; 96% &#8594; ไม่ต้องให้ออกซิเจน</text>
        </g>

        <line x1="390" y1="520" x2="390" y2="540" stroke="#475569" stroke-width="2" marker-end="url(#arrC9)"/>
        <rect x="220" y="540" width="340" height="18" rx="0" fill="none"/>
      </svg>
      <div style="background:linear-gradient(135deg,#7f1d1d,#b91c1c);color:#fff;border-radius:10px;padding:12px 16px;margin:-6px auto 14px;max-width:560px;text-align:center;font-weight:bold">
        4. ประสานส่งต่อศูนย์ Cath lab โรงพยาบาลเอกชัย
      </div>
      <p style="font-size:13px;color:#6b7280;text-align:center;margin-top:-4px">ภาพที่ 2 ผัง CPG-MSO-001 การดูแลผู้ป่วยเจ็บหน้าอกที่แผนกผู้ป่วยนอก</p>

      <h4>3. รายละเอียดแต่ละขั้นตอนที่พยาบาลต้องปฏิบัติ</h4>

      <p><strong>3.1 การซักประวัติและคัดกรอง (Step 1)</strong></p>
      <ul>
        <li>ซักถามลักษณะอาการปวด ตำแหน่ง การร้าว และระยะเวลาที่เริ่มมีอาการ อย่างละเอียดและรวดเร็ว</li>
        <li>ประเมินอายุ เพศ และปัจจัยเสี่ยง (DM, HT, DLP, อ้วน, สูบบุหรี่) และประวัติเคยขยายหลอดเลือดหัวใจ</li>
        <li>หากเข้าเกณฑ์คัดกรอง ให้ดำเนินการตาม Flow ทันที ไม่ปล่อยให้ผู้ป่วยรอคิวตามปกติ</li>
      </ul>

      <p><strong>3.2 การประสานทำ EKG 12 Lead ภายใน 10 นาที (Step 2)</strong></p>
      <ul>
        <li>พยาบาลต้องประสานให้ผู้ป่วยได้รับการตรวจคลื่นไฟฟ้าหัวใจ (EKG) 12 Lead ให้แล้วเสร็จ<strong>ภายใน 10 นาที</strong>นับจากจุดคัดกรอง เพื่อไม่ให้การวินิจฉัยและการรักษาล่าช้า</li>
        <li>นำผล EKG ให้แพทย์อ่านและแปลผลทันทีที่ทำเสร็จ</li>
      </ul>

      <p><strong>3.3 กรณีผล EKG เป็นลบ</strong></p>
      <ul>
        <li>ให้การตรวจรักษาต่อไป<strong>ตามดุลยพินิจของแพทย์</strong> พยาบาลติดตามอาการผู้ป่วยต่อเนื่องระหว่างรอแพทย์ตรวจ</li>
      </ul>

      <p><strong>3.4 กรณีผล EKG เป็นบวก (เข้าได้กับ STEMI / Possible ACS)</strong></p>
      <ul>
        <li><strong>เตรียมยาให้พร้อมตามรายการที่ CPG กำหนด</strong> ได้แก่ ASA 300 mg 1 tab, Plavix 75 mg 4 tab, Xarator 40 mg 1 tab เพื่อรอแพทย์ตรวจยืนยันและสั่งใช้จริง</li>
        <li>เปิดเส้นให้สารน้ำทางหลอดเลือดดำ IVF LRI 1000 ml แบบ KVO (Keep Vein Open)</li>
        <li>เจาะเลือดส่งตรวจตามรายการ: CBC, BUN, Cr, Electrolyte, Sugar, Trop-T, HbA1C, Lipid profile</li>
        <li>ติดตาม O2 saturation อย่างต่อเนื่อง — หาก O2 sat <strong>น้อยกว่า 96%</strong> ให้ออกซิเจนทาง cannula <strong>3 LPM</strong> หาก O2 sat <strong>≥ 96%</strong> ไม่จำเป็นต้องให้ออกซิเจนเสริม</li>
        <li>ประสาน<strong>ส่งต่อศูนย์ Cath lab โรงพยาบาลเอกชัย</strong> โดยเร็วที่สุด</li>
      </ul>

      <h4>4. ข้อควรระวังและการรายงานแพทย์</h4>
      <div style="background:#fef2f2;border-left:4px solid #dc2626;padding:12px 14px;border-radius:8px;margin:14px 0">
        หากระหว่างดำเนินการตาม Flow พบว่าผู้ป่วยมีอาการทรุดลง เช่น เจ็บหน้าอกรุนแรงขึ้น หายใจลำบาก ความดันโลหิตต่ำ ชีพจรผิดปกติ หรือระดับความรู้สึกตัวเปลี่ยนแปลง <strong>ต้องรายงานแพทย์ทันที</strong> ไม่รอจนครบทุกขั้นตอนของ Flow
      </div>

      <h4>5. สรุปประเด็นสำคัญ</h4>
      <div style="background:#eff6ff;border-radius:10px;padding:14px">
        <ol style="margin:0;padding-left:20px;line-height:1.9">
          <li>คัดกรองผู้ป่วยเจ็บหน้าอกตามเกณฑ์: ลักษณะอาการ + อายุ (ชาย &gt;30 ปี, หญิง &gt;40 ปี) + ปัจจัยเสี่ยง + ประวัติขยายหลอดเลือดหัวใจ</li>
          <li>ทำ EKG 12 Lead ให้แล้วเสร็จภายใน <strong>10 นาที</strong></li>
          <li>EKG ลบ &rarr; รักษาตามดุลยพินิจแพทย์ / EKG บวก &rarr; เข้าสู่ Flow STEMI (Possible ACS)</li>
          <li>เตรียมยา (ASA, Plavix, Xarator) สารน้ำ (IVF LRI KVO) และ Lab ตามรายการที่ CPG กำหนด <strong>เพื่อรอแพทย์ยืนยันสั่งใช้ ไม่ใช่การตัดสินใจของพยาบาลเอง</strong></li>
          <li>ให้ออกซิเจนตามเกณฑ์ O2 sat (&lt;96% ให้ 3 LPM, &ge;96% ไม่ต้องให้)</li>
          <li>ประสานส่งต่อศูนย์ Cath lab โรงพยาบาลเอกชัยทันทีเมื่อยืนยัน STEMI</li>
          <li>ตลอดกระบวนการ หากอาการผู้ป่วยเปลี่ยนแปลง ต้องรายงานแพทย์ทันที</li>
        </ol>
      </div>

      <p style="color:#6b7280;font-size:13px;margin-top:14px">เนื้อหานี้จัดทำเพื่อการอบรมบุคลากรภายในตาม CPG-MSO-001 ฉบับปัจจุบันของโรงพยาบาลเอกชัยเท่านั้น หากมีการปรับปรุง CPG ฉบับใหม่ ให้ยึดตามเอกสารฉบับล่าสุดที่ฝ่ายพัฒนาคุณภาพประกาศใช้เป็นหลัก</p>
    `,
    quiz: [
      { q: 'ตาม CPG-MSO-001 เกณฑ์อายุที่ต้องคัดกรองภาวะเจ็บหน้าอกเข้าข่ายกลุ่มเสี่ยงคือข้อใด',
        options: ['ชายอายุมากกว่า 30 ปี และหญิงอายุมากกว่า 40 ปี', 'ชายอายุมากกว่า 40 ปี และหญิงอายุมากกว่า 50 ปี', 'ชายอายุมากกว่า 50 ปี และหญิงอายุมากกว่า 60 ปี', 'ทุกช่วงอายุโดยไม่จำกัด'], answer: 0 },

      { q: 'ลักษณะอาการเจ็บหน้าอกที่เข้าเกณฑ์คัดกรองตาม CPG-MSO-001 คือข้อใด',
        options: ['ปวดศีรษะร้าวไปท้ายทอย', 'เจ็บแน่น ๆ ตื้อ ๆ กลางอกหรือกลางลิ้นปี่ ร้าวไปคอ กราม แขนสองข้าง หรือทะลุไปหลัง', 'ปวดท้องบิดเป็นพัก ๆ', 'ปวดชาบริเวณขาเวลาเดิน'], answer: 1 },

      { q: 'ปัจจัยเสี่ยง (RISK) ที่ระบุไว้ใน CPG-MSO-001 ได้แก่ข้อใด',
        options: ['ไทรอยด์เป็นพิษ', 'โรคไตเรื้อรัง', 'เบาหวาน ความดันโลหิตสูง ไขมันในเลือดสูง อ้วน สูบบุหรี่', 'โรคภูมิแพ้'], answer: 2 },

      { q: 'ตาม CPG-MSO-001 ประวัติสำคัญที่พยาบาลต้องซักเพิ่มเติมจากผู้ป่วยเจ็บหน้าอกคือข้อใด',
        options: ['เคยผ่าตัดไส้ติ่ง', 'เคยได้รับวัคซีนไข้หวัดใหญ่', 'เคยกระดูกหัก', 'เคยได้รับการขยายหลอดเลือดหัวใจ'], answer: 3 },

      { q: 'เมื่อผู้ป่วยเข้าเกณฑ์คัดกรองเจ็บหน้าอก ต้องทำ EKG 12 Lead ให้แล้วเสร็จภายในระยะเวลาใด',
        options: ['ภายใน 10 นาที', 'ภายใน 30 นาที', 'ภายใน 1 ชั่วโมง', 'ภายใน 2 ชั่วโมง'], answer: 0 },

      { q: 'หากผล EKG เป็นลบ (EKG-) ตาม CPG-MSO-001 ต้องปฏิบัติอย่างไร',
        options: ['ให้ผู้ป่วยกลับบ้านได้ทันที', 'ให้การตรวจรักษาต่อไปตามดุลยพินิจของแพทย์', 'ให้ยา ASA ทันทีโดยไม่ต้องรอแพทย์', 'ส่งต่อศูนย์ Cath lab ทันที'], answer: 1 },

      { q: 'ผล EKG เป็นบวก (EKG+) ตาม Flow ของ CPG-MSO-001 บ่งชี้ถึงภาวะใด',
        options: ['ภาวะขาดน้ำ', 'ภาวะไตวายเฉียบพลัน', 'STEMI (Possible ACS)', 'โรคกระเพาะอาหาร'], answer: 2 },

      { q: 'ตามรายการ Standing Order ของ CPG-MSO-001 เมื่อพบ STEMI ต้องเตรียมยา ASA ขนาดใด',
        options: ['ASA 100 mg 2 tab', 'ASA 500 mg 1 tab', 'ASA 81 mg 4 tab', 'ASA 300 mg 1 tab'], answer: 3 },

      { q: 'ตามรายการยาที่ต้องเตรียมเมื่อพบ STEMI ขนาดยา Plavix ที่ระบุไว้คือข้อใด',
        options: ['Plavix 75 mg 4 tab', 'Plavix 75 mg 1 tab', 'Plavix 300 mg 1 tab', 'Plavix 75 mg 2 tab'], answer: 0 },

      { q: 'ตามรายการยาที่ต้องเตรียมเมื่อพบ STEMI ขนาดยา Xarator ที่ระบุไว้คือข้อใด',
        options: ['Xarator 20 mg 2 tab', 'Xarator 40 mg 1 tab', 'Xarator 10 mg 4 tab', 'Xarator 80 mg 1 tab'], answer: 1 },

      { q: 'ตาม CPG-MSO-001 สารน้ำทางหลอดเลือดดำที่ต้องให้เมื่อพบ STEMI คือข้อใด',
        options: ['5%D/W 1000 ml แบบ free flow', 'NSS 500 ml เปิดเต็มที่', 'IVF LRI 1000 ml แบบ KVO', 'D5W 1000 ml แบบ KVO'], answer: 2 },

      { q: 'รายการ Lab ที่ต้องส่งตรวจครบถ้วนตาม CPG-MSO-001 เมื่อพบ STEMI คือข้อใด',
        options: ['CBC และ Urine analysis เท่านั้น', 'CBC, BUN, Cr เท่านั้น', 'Chest X-ray อย่างเดียว', 'CBC, BUN, Cr, Electrolyte, Sugar, Trop-T, HbA1C, Lipid profile'], answer: 3 },

      { q: 'ตาม CPG-MSO-001 เกณฑ์ O2 saturation ที่ต้องให้ออกซิเจนเสริมแก่ผู้ป่วยคือข้อใด',
        options: ['O2 sat น้อยกว่า 96%', 'O2 sat น้อยกว่า 90%', 'O2 sat น้อยกว่า 92%', 'O2 sat น้อยกว่า 94%'], answer: 0 },

      { q: 'เมื่อ O2 saturation ต่ำกว่าเกณฑ์ ตาม CPG-MSO-001 ต้องให้ออกซิเจนทาง cannula ในอัตราใด',
        options: ['1 LPM', '3 LPM', '5 LPM', '10 LPM'], answer: 1 },

      { q: 'หาก O2 saturation อยู่ที่ 96% ขึ้นไป ตาม CPG-MSO-001 ต้องปฏิบัติอย่างไร',
        options: ['ให้ O2 mask 6 LPM ทันที', 'ให้ O2 cannula 5 LPM', 'ไม่จำเป็นต้องให้ออกซิเจนเสริม', 'ให้ O2 100% ผ่าน Bag-Valve-Mask'], answer: 2 },

      { q: 'เมื่อยืนยันภาวะ STEMI แล้ว ตาม CPG-MSO-001 ต้องประสานส่งต่อผู้ป่วยไปยังจุดใด',
        options: ['ห้องผ่าตัดทั่วไป', 'แผนกอายุรกรรมทั่วไป', 'หอผู้ป่วยใน (ward) ทั่วไป', 'ศูนย์ Cath lab โรงพยาบาลเอกชัย'], answer: 3 },

      { q: 'บทบาทที่ถูกต้องของพยาบาลในการเตรียมยา (ASA, Plavix, Xarator) เมื่อผล EKG เข้าเกณฑ์ STEMI คือข้อใด',
        options: ['เตรียมยาให้พร้อมตามรายการที่ CPG กำหนด เพื่อรอแพทย์ยืนยันสั่งใช้จริง', 'ตัดสินใจให้ยาแก่ผู้ป่วยเองได้ทันทีโดยไม่ต้องรอแพทย์', 'ปรับลดขนาดยาได้ตามดุลยพินิจของพยาบาลเอง', 'ไม่ต้องเตรียมยาจนกว่าแพทย์จะเขียนคำสั่งครบทุกตัวก่อน'], answer: 0 },

      { q: 'ข้อใดคือบทบาทที่ถูกต้องของพยาบาลผู้ป่วยนอกอายุรกรรม เมื่อพบผู้ป่วยเข้าเกณฑ์คัดกรองเจ็บหน้าอก',
        options: ['รอให้แพทย์ซักประวัติเองทั้งหมดก่อนจึงเริ่มดำเนินการ', 'ซักประวัติ/คัดกรองตามเกณฑ์ทันที และประสานทำ EKG 12 Lead ภายในเวลาที่กำหนดโดยไม่รอช้า', 'ให้ผู้ป่วยนั่งรอคิวตามลำดับปกติเหมือนผู้ป่วยทั่วไป', 'แนะนำให้ผู้ป่วยไปพบแพทย์คลินิกภายนอกก่อน'], answer: 1 },

      { q: 'ข้อใดต่อไปนี้ "ไม่ใช่" ปัจจัยเสี่ยง (RISK) ที่ระบุไว้ใน CPG-MSO-001',
        options: ['เบาหวาน (DM)', 'ความดันโลหิตสูง (HT)', 'ประวัติแพ้อาหารทะเล', 'สูบบุหรี่'], answer: 2 },

      { q: 'เป้าหมายสำคัญที่สุดของ CPG-MSO-001 ฉบับนี้คือข้อใด',
        options: ['ลดค่าใช้จ่ายในการตรวจรักษาผู้ป่วย', 'เพิ่มจำนวนผู้ป่วยที่มารับบริการ', 'ลดจำนวนเอกสารที่ต้องบันทึก', 'คัดกรองและวินิจฉัยภาวะ STEMI ได้อย่างรวดเร็ว เพื่อส่งต่อรักษาทันเวลา ("Time is muscle")'], answer: 3 },
    ]
  },


   {
    id: 'c8',
    title: 'Target, KPI และ Scope of Service ของแผนกอายุรกรรม ปี 2569',
    desc: '',
    thumbnail: 'https://raw.github.com/Kung54150/Med-LMS/main/c8-cover.jpg',
    category: 'Job Training',
    type: 'article',
    publishAt: '2026-08-27 21:00',
    reference: [
      'ศูนย์อายุรกรรม โรงพยาบาลเอกชัย. (2569). Target 2569 (2026) ไฟล์สำหรับส่งฝ่ายที่เกี่ยวข้อง [เอกสารภายใน].',
      'ศูนย์อายุรกรรม โรงพยาบาลเอกชัย. (2569). KPI Med 2026 Update [เอกสารภายใน].',
      'โรงพยาบาลเอกชัย. (2569). 2.FR-QMS-050 แบบฟอร์ม Scope of Service ศูนย์อายุรกรรม ปี 2569 [เอกสารควบคุมคุณภาพภายใน].'
    ],
    content: `
      <figure style="margin:0 0 18px;text-align:center">
        <svg viewBox="0 0 700 260" style="width:100%;max-width:700px;height:auto;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,.15)" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ปกบทเรียน Target, KPI และ Scope of Service ของแผนกอายุรกรรม ปี 2569">
          <defs>
            <linearGradient id="c8bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#1e3a8a"/>
              <stop offset="55%" stop-color="#2563eb"/>
              <stop offset="100%" stop-color="#0d9488"/>
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="700" height="260" rx="14" fill="url(#c8bg)"/>
          <circle cx="670" cy="20" r="90" fill="#ffffff" opacity="0.06"/>
          <circle cx="20" cy="245" r="70" fill="#ffffff" opacity="0.06"/>
          <text x="350" y="38" text-anchor="middle" font-size="14" fill="#bfdbfe" font-weight="bold" letter-spacing="1">ศูนย์อายุรกรรม &#183; โรงพยาบาลเอกชัย</text>
          <text x="350" y="72" text-anchor="middle" font-size="25" fill="#ffffff" font-weight="bold">Target &amp; KPI</text>
          <text x="350" y="98" text-anchor="middle" font-size="17" fill="#e0f2fe">และ Scope of Service ปี 2569</text>
          <rect x="275" y="112" width="150" height="28" rx="14" fill="#facc15"/>
          <text x="350" y="130" text-anchor="middle" font-size="13" font-weight="bold" fill="#78350f">ฉบับพนักงาน</text>

          <g font-size="10.5" fill="#ffffff" font-weight="bold">
            <rect x="95" y="150" width="120" height="52" rx="9" fill="#ffffff" opacity="0.14"/>
            <text x="155" y="171" text-anchor="middle">Financial</text>
            <text x="155" y="188" text-anchor="middle" font-size="9" font-weight="normal" fill="#e0f2fe">ด้านการเงิน</text>

            <rect x="225" y="150" width="120" height="52" rx="9" fill="#ffffff" opacity="0.14"/>
            <text x="285" y="171" text-anchor="middle">Customer</text>
            <text x="285" y="188" text-anchor="middle" font-size="9" font-weight="normal" fill="#e0f2fe">ด้านลูกค้า</text>

            <rect x="355" y="150" width="120" height="52" rx="9" fill="#ffffff" opacity="0.14"/>
            <text x="415" y="165" text-anchor="middle">Internal</text>
            <text x="415" y="179" text-anchor="middle">Process</text>
            <text x="415" y="194" text-anchor="middle" font-size="8.5" font-weight="normal" fill="#e0f2fe">กระบวนการภายใน</text>

            <rect x="485" y="150" width="120" height="52" rx="9" fill="#ffffff" opacity="0.14"/>
            <text x="545" y="165" text-anchor="middle">Learning</text>
            <text x="545" y="179" text-anchor="middle">&amp; Growth</text>
            <text x="545" y="194" text-anchor="middle" font-size="8" font-weight="normal" fill="#e0f2fe">การเรียนรู้/พัฒนา</text>
          </g>

          <text x="350" y="224" text-anchor="middle" font-size="12" fill="#dbeafe">
            <tspan x="350" dy="0">รวมเป้าหมาย 20 ตัวชี้วัด (KPI) และขอบเขตการให้บริการ</tspan>
            <tspan x="350" dy="17">(Scope of Service) ฉบับปี 2569</tspan>
          </text>
        </svg>
        <figcaption style="font-size:13px;color:#6b7280;margin-top:8px">
          ภาพที่ 1 ปกบทเรียน Target, KPI และ Scope of Service ของศูนย์อายุรกรรม ปี 2569
        </figcaption>
      </figure>

      <p>บทเรียนนี้รวบรวม <strong>เป้าหมาย (Target)</strong>, <strong>ตัวชี้วัดผลการปฏิบัติงาน (KPI)</strong> และ <strong>ขอบเขตการให้บริการ (Scope of Service)</strong> ของ<strong>ศูนย์อายุรกรรม โรงพยาบาลเอกชัย ประจำปี 2569</strong> เพื่อให้บุคลากรทุกระดับในแผนกเข้าใจทิศทาง เป้าหมาย และขอบเขตความรับผิดชอบของหน่วยงานตรงกัน สามารถนำไปใช้ในการปฏิบัติงานประจำวันและร่วมขับเคลื่อนแผนกให้บรรลุเป้าหมายที่วางไว้</p>

      <div style="background:#eff6ff;border-left:4px solid #2563eb;padding:12px 14px;border-radius:8px;margin:14px 0">
        เนื้อหาในบทเรียนนี้อ้างอิงเฉพาะ <strong>เป้าหมายที่ตั้งไว้สำหรับปี 2569</strong> และ <strong>ขอบเขตงานตามมาตรฐานที่กำหนด</strong> เท่านั้น ไม่รวมผลการปฏิบัติงานจริงรายเดือนที่ผ่านมา ผู้เรียนควรติดตามผลการดำเนินงานจริงของแผนกเพิ่มเติมจากรายงานประจำเดือนของหัวหน้าแผนก
      </div>

      <h4>1. ขอบเขตการให้บริการ (Scope of Service) ของศูนย์อายุรกรรม</h4>

      <p><strong>1.1 สถานที่ตั้ง</strong> — ศูนย์อายุรกรรมตั้งอยู่ชั้นที่ 1 โรงพยาบาลเอกชัย เลขที่ 99/9 หมู่ 4 ถนนเอกชัย ตำบลโคกขาม อำเภอเมือง จังหวัดสมุทรสาคร 74000 ติดต่อประสานงานได้ที่เบอร์ 1715 หรือ 034-417999 ต่อ 110, 111</p>

      <p><strong>1.2 กลุ่มผู้รับบริการ</strong> — ให้บริการคัดกรองและตรวจรักษาพยาบาลผู้ป่วยนอกทั่วไป <strong>อายุมากกว่า 14 ปีขึ้นไป</strong> ครอบคลุมสาขาอายุรกรรมทั่วไป ระบบหัวใจ ระบบต่อมไร้ท่อ ระบบสมองและหลอดเลือด อายุรกรรมโรคข้อและรูมาติสซั่ม อายุรกรรมทรวงอก อายุรกรรมโรคเลือด ระบบไต อายุรกรรมโรคปอด จิตเวชที่ไม่ใช่ภาวะฉุกเฉิน (อายุ 18 ปีขึ้นไป) มะเร็งที่ไม่ใช่ภาวะฉุกเฉิน อายุรกรรมทางเดินอาหาร อายุรกรรมโภชนศาสตร์คลินิก โรคทางตจวิทยา อายุรศาสตร์โรคติดเชื้อ และการให้คำปรึกษาดูแลผู้สูงอายุโดยทีมแพทย์ผู้เชี่ยวชาญ</p>

      <p><strong>1.3 คุณวุฒิและทักษะสำคัญของบุคลากร</strong></p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:560px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left">ตำแหน่ง</th><th style="text-align:left">การศึกษาขั้นต่ำ / คุณสมบัติเฉพาะ</th></tr></thead>
          <tbody>
            <tr><td><strong>หัวหน้าแผนก</strong></td><td>ปริญญาตรีสาขาการพยาบาลและการผดุงครรภ์ชั้น 1 มีใบประกอบวิชาชีพและเป็นสมาชิกสภาการพยาบาล ไม่เคยถูกเพิกถอน/พักใบอนุญาต มีทักษะการพยาบาลผู้ใหญ่-ผู้สูงอายุและจิตเวช ทักษะการบริหารและเจรจาต่อรอง ผ่านการอบรม ACLS และมาตรฐานสถานพยาบาล</td></tr>
            <tr><td><strong>พยาบาลวิชาชีพ</strong></td><td>ปริญญาตรีสาขาการพยาบาลและการผดุงครรภ์ชั้น 1 มีใบอนุญาตประกอบวิชาชีพ มีทักษะการพยาบาลผู้ใหญ่-ผู้สูงอายุ จิตเวช และการเจรจาต่อรอง</td></tr>
            <tr><td><strong>เจ้าหน้าที่ผู้ช่วยพยาบาล</strong></td><td>มัธยมศึกษาปีที่ 6 ขึ้นไป ผ่านหลักสูตรประกาศนียบัตรผู้ช่วยพยาบาล มีทักษะการบริการและการสื่อสาร</td></tr>
            <tr><td><strong>เจ้าหน้าที่ผู้ช่วยเหลือผู้ป่วย</strong></td><td>มัธยมศึกษาปีที่ 6 ขึ้นไป ผ่านการอบรมหลักสูตรการดูแลเด็กและผู้สูงอายุ มีทักษะการบริการและการสื่อสาร</td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:13px;color:#6b7280">ทักษะร่วมของทุกระดับ (ตามความรับผิดชอบ): ความสามารถในการประเมินและคัดกรองผู้ป่วย การให้บริการพยาบาลด้านอายุรกรรม และการช่วยเหลือแพทย์ในการตรวจรักษาผู้ป่วย</p>

      <p><strong>1.4 แผนอัตรากำลังของแผนก (ปี 2569)</strong></p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:480px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left">ตำแหน่ง</th><th style="text-align:left">ตำแหน่งประจำ (Full time)</th><th style="text-align:left">Part time</th></tr></thead>
          <tbody>
            <tr><td>หัวหน้าแผนก</td><td>1</td><td>0</td></tr>
            <tr><td>พยาบาลวิชาชีพ</td><td>5</td><td>0</td></tr>
            <tr><td>เจ้าหน้าที่ผู้ช่วยพยาบาล</td><td>7</td><td>0</td></tr>
            <tr><td>เจ้าหน้าที่ผู้ช่วยเหลือผู้ป่วย</td><td>3</td><td>0</td></tr>
          </tbody>
        </table>
      </div>

      <p><strong>1.5 เวลาทำการและอัตรากำลังต่อเวร</strong> — เปิดให้บริการทุกวัน</p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:480px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left">วัน</th><th style="text-align:left">เวลา</th><th style="text-align:left">อัตรากำลัง RN : PN/NA</th></tr></thead>
          <tbody>
            <tr><td>จันทร์ - ศุกร์</td><td>07.00 - 20.00 น.</td><td>4 : 6</td></tr>
            <tr><td>เสาร์</td><td>07.00 - 20.00 น.</td><td>3 : 6</td></tr>
            <tr><td>อาทิตย์</td><td>07.00 - 20.00 น.</td><td>2 : 6</td></tr>
          </tbody>
        </table>
      </div>

      <p><strong>1.6 บริการตรวจวินิจฉัยด้วยเครื่องมือพิเศษที่แผนกให้บริการ</strong></p>
      <ul>
        <li><strong>EKG/ECG (Electrocardiography)</strong> — ตรวจกระแสไฟฟ้าของกล้ามเนื้อหัวใจขณะบีบตัว เพื่อตรวจหาโรคหัวใจเบื้องต้น</li>
        <li><strong>ECHO (Echocardiogram)</strong> — ตรวจหัวใจด้วยคลื่นความถี่สูง ดูความผิดปกติของหัวใจและหลอดเลือด เช่น โรคหัวใจแต่กำเนิด โรคลิ้นหัวใจ โรคกล้ามเนื้อหัวใจ</li>
        <li><strong>EKG Holter 24 และ 48 ชั่วโมง</strong> — ตรวจจังหวะและอัตราการเต้นของหัวใจต่อเนื่อง เพื่อประเมินภาวะหัวใจเต้นผิดจังหวะ</li>
        <li><strong>Carotid Duplex Ultrasound</strong> — ตรวจหลอดเลือดใหญ่ที่คอที่ไปเลี้ยงสมอง ด้วยคลื่นเสียงความถี่สูง เพื่อดูการไหลเวียนเลือดและคราบหินปูน/ไขมันในหลอดเลือด</li>
        <li><strong>MOCA และ TMSE</strong> — แบบประเมินความจำและการรับรู้ ใช้ประกอบการวินิจฉัยโรคทางสมอง เช่น อัลไซเมอร์ในผู้สูงอายุ</li>
        <li><strong>MMSE, 2Q, 9Q, 8Q</strong> — แบบประเมินสภาพจิตและภาวะซึมเศร้า</li>
        <li><strong>Stroke care map (Stroke fast track)</strong> — ระบบดูแลผู้ป่วยเส้นเลือดสมองตีบ/ตันอย่างรวดเร็ว เพื่อลดภาวะแทรกซ้อน</li>
        <li><strong>Sepsis Guideline</strong> — แนวทางดูแลผู้ป่วย Sepsis อย่างมีประสิทธิภาพ</li>
        <li><strong>Sleep test</strong> — ตรวจคุณภาพการนอนหลับ ช่วยวินิจฉัยภาวะหยุดหายใจขณะหลับ</li>
        <li><strong>Lung function test</strong> — ตรวจสมรรถภาพปอด วัดปริมาตร ความจุ และการแลกเปลี่ยนก๊าซของปอด</li>
      </ul>

      <p><strong>1.7 ผู้ป่วยกลุ่มที่ต้องประเมินและประเมินซ้ำเป็นพิเศษ</strong></p>
      <ul>
        <li>ผู้ป่วยที่ต้องเก็บสิ่งส่งตรวจชิ้นเนื้อเพื่อส่งตรวจพยาธิวิทยา</li>
        <li>ผู้ป่วยที่ได้รับการฉีดยาทางหลอดเลือดดำหรือกล้ามเนื้อ</li>
        <li>ผู้ป่วยที่มีไข้สูง ความดันโลหิตสูงไม่ทราบสาเหตุ หายใจเร็ว ชีพจรเร็วไม่ทราบสาเหตุ หรืออาการไม่คงที่</li>
        <li><strong>ผู้ป่วยชายอายุมากกว่า 30 ปี และผู้ป่วยหญิงอายุมากกว่า 40 ปี ที่มาด้วยอาการเจ็บหน้าอก</strong></li>
        <li>ผู้ป่วยที่ได้รับเลือดหรือส่วนประกอบของเลือด</li>
        <li>ผู้ป่วยที่ได้รับยาที่มีผลต่อระดับความรู้สึกตัวหรือทำให้ง่วงนอน</li>
        <li>ผู้ป่วยที่มีความเสี่ยงต่อการพลัดตกหกล้ม</li>
        <li>ผู้ป่วยที่ได้รับการตรวจ Bone marrow biopsy</li>
      </ul>

      <p><strong>1.8 เป้าหมายสูงสุดของแผนก</strong></p>
      <ul>
        <li>ซักประวัติถูกต้อง ครอบคลุมตามมาตรฐาน และคัดกรองแยกประเภทความรุนแรงได้อย่างถูกต้อง รวดเร็ว ปลอดภัย</li>
        <li>ผู้ป่วยได้รับการตรวจวินิจฉัยจากแพทย์อย่างรวดเร็ว ถูกต้อง เหมาะสม</li>
        <li>ผู้ป่วยและญาติพึงพอใจ ประทับใจในบริการที่ได้รับ</li>
        <li>บริการโดยยึดผู้รับบริการเป็นศูนย์กลาง ได้มาตรฐานวิชาชีพ สร้างความเชื่อมั่นและความพึงพอใจ</li>
        <li>เป็นศูนย์ที่สร้างชื่อเสียงและสร้างรายได้ให้แก่โรงพยาบาล</li>
        <li>ผู้ปฏิบัติงานมีความสุขในการทำงาน และได้รับการฝึกอบรมเพิ่มพูนทักษะวิชาชีพอย่างต่อเนื่อง</li>
      </ul>

      <h4>2. Target และ KPI ปี 2569 ตามแนวคิด Balanced Scorecard (BSC)</h4>
      <p>แผนกอายุรกรรมกำหนดตัวชี้วัดผลการปฏิบัติงานครอบคลุม 4 มุมมอง ได้แก่ ด้านการเงิน (Financial) ด้านลูกค้า (Customer) ด้านกระบวนการภายใน (Internal Process) และด้านการเรียนรู้และพัฒนา (Learning &amp; Growth) โดยมีเป้าหมาย (Target) ปี 2569 ดังนี้</p>

      <p><strong>2.1 มุมมองด้านการเงิน (Financial Perspective)</strong></p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:600px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left">KPI</th><th style="text-align:left">ตัวชี้วัด</th><th style="text-align:left">Target ปี 2569</th></tr></thead>
          <tbody>
            <tr><td>F1K1</td><td>Revenue Growth of Medicine center</td><td>เพิ่มขึ้นจากปี 2568 <strong>≥ 13%</strong></td></tr>
            <tr><td>F1K2</td><td>Revenue Growth of Psychiatric center</td><td>เพิ่มขึ้นจากปี 2568 <strong>≥ 11%</strong></td></tr>
            <tr><td>F1K3</td><td>Visit of patient/month (Med)</td><td><strong>≥ 30,156 คน/ปี</strong> ตาม Target รายเดือน</td></tr>
            <tr><td>F1K4</td><td>Visit of Psychiatric patient/month</td><td><strong>≥ 411 คน/ปี</strong> ตาม Target รายเดือน</td></tr>
            <tr><td>F2K5</td><td>%OT</td><td><strong>≤ 20%</strong> ของเงินเดือนรวม</td></tr>
            <tr><td>F2K6</td><td>Total Expense/Revenue</td><td><strong>≤ 15%</strong></td></tr>
            <tr><td>F2K7</td><td>Stationary/Visit</td><td><strong>≤ 8 บาท</strong></td></tr>
            <tr><td>F3K8</td><td>เครื่องมือแพทย์ที่ได้รับ Calibration ตามแผนของ MTD</td><td><strong>≥ 90%</strong></td></tr>
          </tbody>
        </table>
      </div>

      <p><strong>2.2 มุมมองด้านลูกค้า (Customer Perspective)</strong></p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:520px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left">KPI</th><th style="text-align:left">ตัวชี้วัด</th><th style="text-align:left">Target ปี 2569</th></tr></thead>
          <tbody>
            <tr><td>C1K1</td><td>External CSI (ความพึงพอใจลูกค้าภายนอก)</td><td><strong>≥ 4.7</strong></td></tr>
            <tr><td>C1K2</td><td>Internal CSI (ความพึงพอใจลูกค้าภายใน/ระหว่างแผนก)</td><td><strong>≥ 4.6</strong></td></tr>
            <tr><td>C1K3</td><td>จำนวนข้อร้องเรียนด้านพฤติกรรมบริการ</td><td><strong>0 ครั้ง</strong></td></tr>
          </tbody>
        </table>
      </div>

      <p><strong>2.3 มุมมองด้านกระบวนการภายใน (Internal Process Perspective)</strong></p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:620px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left">KPI</th><th style="text-align:left">ตัวชี้วัด</th><th style="text-align:left">Target ปี 2569</th></tr></thead>
          <tbody>
            <tr><td>I1K1</td><td>จำนวนข้อร้องเรียนเรื่องระยะเวลารอคอยตรวจของผู้ป่วย OPD</td><td><strong>0 ครั้ง</strong></td></tr>
            <tr><td>I1K2</td><td>Waiting time OPD NUR-OCS1 (รอซักประวัติ)</td><td>เฉลี่ย <strong>≤ 15 นาที</strong></td></tr>
            <tr><td>I1K3</td><td>Waiting time OPD NUR-PHA (รอรับยา)</td><td>เฉลี่ย <strong>≤ 90 นาที</strong></td></tr>
            <tr><td>I1K4</td><td>จำนวนข้อร้องเรียนเรื่องระยะเวลารอห้องผู้ป่วย Admit</td><td><strong>0 ครั้ง</strong></td></tr>
            <tr><td>I2K5</td><td>เหตุการณ์ไม่พึงประสงค์จากการดูแลรักษาพยาบาล ระดับ C ขึ้นไป</td><td><strong>0 ครั้ง</strong></td></tr>
            <tr><td>I2K6</td><td>จำนวนผู้ป่วยเบาหวานที่กลับมารักษาด้วยภาวะแทรกซ้อน</td><td><strong>0 ราย</strong></td></tr>
            <tr><td>I2K7</td><td>ผู้ป่วยกลับมารักษาซ้ำที่ OPD1 ใน 28 วันจากภาวะแทรกซ้อนความดันสูง</td><td><strong>0 ราย</strong></td></tr>
            <tr><td>I2K8</td><td>จำนวนการรายงานอุบัติการณ์ของแผนกใน 1 เดือน</td><td><strong>≥ 3 เรื่อง/เดือน</strong></td></tr>
            <tr><td>I2K9</td><td>CQI success</td><td><strong>1 เรื่องต่อปี</strong></td></tr>
          </tbody>
        </table>
      </div>

      <p><strong>2.4 มุมมองด้านการเรียนรู้และพัฒนา (Learning &amp; Growth Perspective)</strong></p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:560px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left">KPI</th><th style="text-align:left">ตัวชี้วัด</th><th style="text-align:left">Target ปี 2569</th></tr></thead>
          <tbody>
            <tr><td>L1K1</td><td>OJT (การสอนงาน)</td><td><strong>1 เรื่อง/เดือน</strong></td></tr>
            <tr><td>L1K2</td><td>จำนวนครั้งการเข้ารับการอบรมตามแผนของฝ่ายการพยาบาล</td><td><strong>1 ครั้ง/เดือน</strong></td></tr>
            <tr><td>L1K3</td><td>จำนวนบุคลากรในฝ่ายที่เข้ารับการอบรมตามแผนขององค์กร</td><td><strong>≥ 80%</strong></td></tr>
            <tr><td>L2K4</td><td>พนักงานใหม่ที่ได้รับการ POC (ปฐมนิเทศ/สอนงาน) โดยหัวหน้างาน</td><td><strong>≥ 100%</strong></td></tr>
            <tr><td>L2K5</td><td>จำนวนครั้งการประชุมแผนกใน 1 เดือน</td><td><strong>1 ครั้ง/เดือน</strong></td></tr>
          </tbody>
        </table>
      </div>

      <h4>3. แนวทางสำคัญที่ทุกคนในแผนกมีส่วนร่วมขับเคลื่อนเป้าหมาย</h4>
      <ul>
        <li>ร่วมประชาสัมพันธ์และส่งเสริมการขายแพ็กเกจตรวจที่เกี่ยวข้องกับแผนก เพื่อสนับสนุนเป้าหมายด้านรายได้และจำนวนผู้รับบริการ</li>
        <li>สอบถามความต้องการ Admit ของผู้รับบริการทุกรายที่มีข้อบ่งชี้ และประสานงาน UR/Admission เมื่อพบปัญหาสิทธิประกัน เพื่อสนับสนุนการควบคุมรายได้และค่าใช้จ่าย</li>
        <li>ให้บริการด้วยมาตรฐานเดียวกันทุกจุดบริการ แจ้งขั้นตอนและระยะเวลารอคอยให้ผู้รับบริการทราบอย่างชัดเจน เพื่อสนับสนุนเป้าหมายด้านความพึงพอใจลูกค้า (CSI)</li>
        <li>ค้นหาและรายงานความเสี่ยงประจำวัน เข้าร่วมทบทวนอุบัติการณ์ในที่ประชุมแผนก เพื่อสนับสนุนเป้าหมายด้านความปลอดภัยของผู้ป่วย</li>
        <li>เข้าร่วมกิจกรรม OJT และการอบรมตามแผนของฝ่ายการพยาบาลอย่างสม่ำเสมอ เพื่อพัฒนาศักยภาพตนเองและสนับสนุนเป้าหมายด้านการเรียนรู้ของหน่วยงาน</li>
      </ul>

      <p style="color:#6b7280;font-size:13px;margin-top:14px">เนื้อหานี้จัดทำขึ้นเพื่อการอบรมบุคลากรภายในให้เข้าใจเป้าหมาย ตัวชี้วัด และขอบเขตบริการของแผนกอายุรกรรมประจำปี 2569 อ้างอิงจากเอกสาร Target/KPI และ Scope of Service ฉบับล่าสุดของแผนก หากมีการปรับปรุงเป้าหมายหรือขอบเขตบริการในภายหลัง ให้ยึดตามเอกสารฉบับทางการที่หัวหน้าแผนกประกาศใช้เป็นหลัก</p>
    `,
    quiz: [
      { q: 'ศูนย์อายุรกรรม โรงพยาบาลเอกชัย ให้บริการผู้ป่วยนอกทั่วไปในกลุ่มอายุใด',
        options: ['ผู้ป่วยอายุมากกว่า 14 ปีขึ้นไป', 'ผู้ป่วยแรกเกิดถึง 15 ปี', 'ผู้ป่วยอายุ 18 ปีขึ้นไปเท่านั้น', 'ทุกช่วงอายุโดยไม่จำกัด'], answer: 0 },

      { q: 'ตาม Scope of Service คุณวุฒิขั้นต่ำของ "หัวหน้าแผนก" อายุรกรรมคือข้อใด',
        options: ['ปริญญาโทบริหารสาธารณสุข', 'ปริญญาตรีสาขาการพยาบาลและการผดุงครรภ์ชั้น 1 มีใบประกอบวิชาชีพ', 'ประกาศนียบัตรผู้ช่วยพยาบาล', 'ปริญญาตรีสาขาใดก็ได้'], answer: 1 },

      { q: 'อัตรากำลัง RN : PN/NA ของแผนกอายุรกรรมในวันจันทร์-ศุกร์ (07.00-20.00 น.) ตาม Scope of Service เป็นเท่าใด',
        options: ['3 : 6', '2 : 6', '4 : 6', '5 : 5'], answer: 2 },

      { q: 'ตามแผนอัตรากำลังปี 2569 แผนกอายุรกรรมมีตำแหน่ง "พยาบาลวิชาชีพ" ประจำ (Full time) กี่คน',
        options: ['7 คน', '3 คน', '1 คน', '5 คน'], answer: 3 },

      { q: 'เครื่องมือตรวจใดในแผนกอายุรกรรม ใช้ตรวจจังหวะและอัตราการเต้นของหัวใจต่อเนื่อง 24 และ 48 ชั่วโมง',
        options: ['EKG Holter 24 และ 48 hr.', 'ECHO (Echocardiogram)', 'Carotid Duplex Ultrasound', 'Sleep test'], answer: 0 },

      { q: 'การตรวจ Carotid Duplex Ultrasound ในแผนกอายุรกรรม มีวัตถุประสงค์หลักเพื่อตรวจสิ่งใด',
        options: ['ตรวจสมรรถภาพปอด', 'ตรวจหลอดเลือดใหญ่ที่คอที่ไปเลี้ยงสมองว่ามีคราบหินปูน/ไขมันเกาะหรือไม่', 'ตรวจคุณภาพการนอนหลับ', 'ตรวจคลื่นไฟฟ้าหัวใจขณะพัก'], answer: 1 },

      { q: 'แบบประเมิน MOCA และ TMSE ในแผนกอายุรกรรม ใช้ประเมินด้านใดเป็นหลัก',
        options: ['ภาวะซึมเศร้า', 'ความเสี่ยงต่อการพลัดตกหกล้ม', 'ความจำและการรับรู้ (เช่น ประเมินโรคอัลไซเมอร์)', 'ระดับความดันโลหิต'], answer: 2 },

      { q: 'ตาม Scope of Service ผู้ป่วยกลุ่มใดที่ต้องได้รับการประเมินเป็นพิเศษเมื่อมาด้วยอาการเจ็บหน้าอก',
        options: ['ผู้ป่วยชายอายุมากกว่า 50 ปีเท่านั้น', 'ผู้ป่วยหญิงทุกช่วงอายุ', 'เด็กอายุต่ำกว่า 15 ปี', 'ผู้ป่วยชายอายุมากกว่า 30 ปี และผู้ป่วยหญิงอายุมากกว่า 40 ปี'], answer: 3 },

      { q: 'เป้าหมาย (Target) ปี 2569 ของ KPI "F1K1 Revenue Growth of Medicine center" คือข้อใด',
        options: ['เพิ่มขึ้นจากปี 2568 ≥ 13%', 'เพิ่มขึ้นจากปี 2568 ≥ 11%', 'เพิ่มขึ้นจากปี 2568 ≥ 15%', 'เพิ่มขึ้นจากปี 2568 ≥ 20%'], answer: 0 },

      { q: 'เป้าหมายปี 2569 ของ KPI "F1K3 Visit of patient/month (Med)" คือข้อใด',
        options: ['≥ 25,000 คน/ปี', '≥ 30,156 คน/ปี ตาม Target รายเดือน', '≥ 35,000 คน/ปี', '≥ 20,000 คน/ปี'], answer: 1 },

      { q: 'เป้าหมายปี 2569 ของ KPI "F2K5 %OT" คือข้อใด',
        options: ['≤ 15% ของเงินเดือนรวม', '≤ 25% ของเงินเดือนรวม', '≤ 20% ของเงินเดือนรวม', '≤ 10% ของเงินเดือนรวม'], answer: 2 },

      { q: 'เป้าหมายปี 2569 ของ KPI "F2K7 Stationary/Visit" คือข้อใด',
        options: ['≤ 10 บาท', '≤ 5 บาท', '≤ 12 บาท', '≤ 8 บาท'], answer: 3 },

      { q: 'เป้าหมายปี 2569 ของ KPI "F3K8 จำนวนเครื่องมือแพทย์ที่ได้รับ Calibration ตามแผนของ MTD" คือข้อใด',
        options: ['≥ 90%', '≥ 80%', '≥ 95%', '≥ 100%'], answer: 0 },

      { q: 'เป้าหมายปี 2569 ของ KPI "C1K1 External CSI" คือข้อใด',
        options: ['≥ 4.5', '≥ 4.7', '≥ 4.6', '≥ 4.8'], answer: 1 },

      { q: 'เป้าหมายปี 2569 ของ KPI "C1K2 Internal CSI" คือข้อใด',
        options: ['≥ 4.7', '≥ 4.5', '≥ 4.6', '≥ 4.4'], answer: 2 },

      { q: 'เป้าหมายปี 2569 ของ KPI "C1K3 จำนวนข้อร้องเรียนด้านพฤติกรรมบริการ" คือข้อใด',
        options: ['ไม่เกิน 2 ครั้ง', 'ไม่เกิน 1 ครั้ง', 'ไม่เกิน 3 ครั้ง', '0 ครั้ง'], answer: 3 },

      { q: 'เป้าหมายปี 2569 ของ KPI "I1K2 Waiting time OPD NUR-OCS1" (รอซักประวัติ) คือข้อใด',
        options: ['เฉลี่ย ≤ 15 นาที', 'เฉลี่ย ≤ 30 นาที', 'เฉลี่ย ≤ 10 นาที', 'เฉลี่ย ≤ 20 นาที'], answer: 0 },

      { q: 'เป้าหมายปี 2569 ของ KPI "I2K8 จำนวนการรายงานอุบัติการณ์ของแผนกใน 1 เดือน" คือข้อใด',
        options: ['≥ 1 เรื่อง/เดือน', '≥ 3 เรื่อง/เดือน', '≥ 5 เรื่อง/เดือน', '≥ 2 เรื่อง/เดือน'], answer: 1 },

      { q: 'เป้าหมายปี 2569 ของ KPI "L1K1 OJT" คือข้อใด',
        options: ['2 เรื่อง/เดือน', '1 เรื่อง/ไตรมาส', '1 เรื่อง/เดือน', '1 เรื่อง/ปี'], answer: 2 },

      { q: 'เป้าหมายปี 2569 ของ KPI "L1K3 จำนวนบุคลากรในฝ่ายที่เข้ารับการอบรมตามแผนขององค์กร" คือข้อใด',
        options: ['≥ 70%', '≥ 90%', '≥ 100%', '≥ 80%'], answer: 3 },
    ]
  },


{
    id: 'c7',
    title: 'รู้จักแพ็กเกจ Coronary Calcium Score',
    desc: '',
    thumbnail: 'https://raw.githubusercontent.com/Kung54150/Med-LMS/main/c6-calcium-score-promo.jpg',
    category: 'Package/Promotion',
    publishAt: '2026-08-28 21:00',
    type: 'article',
    reference: [
      'โรงพยาบาลเอกชัย. (2569). โปรแกรมตรวจ Coronary Calcium Score [สื่อประชาสัมพันธ์].',
      'สภาการพยาบาล. (ม.ป.ป.). ขอบเขตและมาตรฐานการปฏิบัติการพยาบาลและการผดุงครรภ์. สืบค้นจาก https://www.tnmc.or.th'
    ],
    content: `
      <figure style="margin:0 0 18px;text-align:center">
        <img src="https://raw.githubusercontent.com/Kung54150/Med-LMS/main/c6-calcium-score-promo.jpg"
             alt="โปสเตอร์ประชาสัมพันธ์การตรวจ Coronary Calcium Score โรงพยาบาลเอกชัย ราคา 3,900 บาท"
             style="max-width:100%;height:auto;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.12)">
        <figcaption style="font-size:13px;color:#6b7280;margin-top:8px">
          สื่อประชาสัมพันธ์โปรแกรมตรวจ Coronary Calcium Score ของโรงพยาบาลเอกชัย
        </figcaption>
      </figure>

      <h4>1. แพ็กเกจนี้คืออะไร (สรุปสั้นสำหรับตอบลูกค้า)</h4>
      <p>เป็นการตรวจหา<strong>หินปูนสะสมในหลอดเลือดหัวใจ</strong> ด้วยเครื่อง CT แบบ<strong>ไม่ฉีดสี ไม่เจ็บ</strong> ใช้เวลาอยู่บนเตียงตรวจประมาณ 5-10 นาที เหมาะสำหรับผู้ที่<strong>ยังไม่มีอาการ</strong> แต่อยากรู้ความเสี่ยงโรคหัวใจล่วงหน้า</p>

      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:420px;table-layout:fixed" border="1" cellpadding="8">
          <colgroup>
            <col style="width:22%">
            <col>
            <col style="width:24%">
          </colgroup>
          <tbody>
            <tr style="background:#eff6ff"><td><strong>ชื่อโปรแกรม</strong></td><td colspan="2">Coronary Calcium Score</td></tr>
            <tr style="background:#eff6ff">
              <th style="text-align:left">ประเภท</th>
              <th style="text-align:left">Code / รายการ</th>
              <th style="text-align:left">ราคา</th>
            </tr>
            <tr>
              <td><strong>Package</strong></td>
              <td>CHK1184 — แพ็กเก็จตรวจแคลเซียมในหลอดเลือดหัวใจ CT Calcium Score</td>
              <td style="font-weight:bold;color:#b45309">3,900 บาท<br><span style="font-weight:bold;color:#6b7280;font-size:13px">วันหมดอายุ Package:<br>31&nbsp;ธันวาคม&nbsp;2569</span></td>
            </tr>
            <tr style="background:#f9fafb">
              <td><strong>ราคาปกติ</strong></td>
              <td>XMDCT103 — CT-Calcium Score</td>
              <td style="font-weight:bold;color:#b45309">7,000 บาท</td>
            </tr>
            <tr style="background:#eff6ff"><td><strong>ใช้เวลา</strong></td><td colspan="2">ประมาณ 5-10 นาทีบนเตียงตรวจ (ไม่นับเวลาลงทะเบียน)</td></tr>
            <tr><td><strong>เจ็บไหม / ต้องฉีดยาไหม</strong></td><td colspan="2">ไม่เจ็บ ไม่ต้องฉีดสารทึบรังสี ไม่ต้องนอนโรงพยาบาล</td></tr>
            <tr style="background:#eff6ff"><td><strong>ทราบผลเมื่อไหร่</strong></td><td colspan="2">ตามรอบแพทย์อ่านผลของแต่ละศูนย์ (แนะนำให้ลูกค้ายืนยันวันที่แน่นอนกับศูนย์หัวใจ/จุดนัดหมายอีกครั้ง)</td></tr>
          </tbody>
        </table>
      </div>

      <h4>2. ใครควรตรวจ (ใช้พูดกับลูกค้าได้ตรง ๆ)</h4>
      <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:14px;margin:10px 0">
        <ul style="margin:0;padding-left:20px;line-height:1.85">
          <li>ผู้ที่มีอายุ <strong>40 ปีขึ้นไป</strong></li>
          <li>ผู้ที่มีปัจจัยเสี่ยงต่อการเป็นโรคหลอดเลือดหัวใจตีบ (เช่น ความดันสูง เบาหวาน ไขมันสูง สูบบุหรี่)</li>
          <li>ผู้ที่ต้องการประเมินสุขภาพหัวใจเชิงลึก เพื่อวางแผนการดูแลและป้องกันหลอดเลือดหัวใจตีบ</li>
          <li>คนไม่มีอาการ แต่ต้องการรู้ความเสี่ยงต่อโรคหลอดเลือดหัวใจตีบล่วงหน้า</li>
        </ul>
      </div>
      <p style="background:#fef2f2;border-left:4px solid #dc2626;padding:10px 14px;border-radius:8px;font-size:14px">
        <strong>ถ้าลูกค้าบอกว่ากำลังเจ็บแน่นหน้าอกอยู่ตอนนี้</strong> ห้ามแนะนำให้มาทำแพ็กเกจนี้เด็ดขาด ให้แนะนำเข้าห้องฉุกเฉินทันที หรือโทร 1669
      </p>

      <h4>3. การเตรียมตัวก่อนมาตรวจ (สิ่งที่ลูกค้าถามบ่อยที่สุด)</h4>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:520px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left;width:36%">คำถามลูกค้า</th><th style="text-align:left">คำตอบที่ใช้ได้</th></tr></thead>
          <tbody>
            <tr><td>ต้องงดน้ำงดอาหารไหม</td><td>โดยทั่วไป<strong>ไม่ต้องงด</strong> เพราะไม่มีการฉีดสารทึบรังสี แต่แนะนำให้งดชา กาแฟ เครื่องดื่มชูกำลังก่อนตรวจ เพื่อไม่ให้หัวใจเต้นเร็ว</td></tr>
            <tr><td>ต้องหยุดยาประจำไหม</td><td><strong>ไม่ต้องหยุด</strong> รับประทานยาตามปกติ</td></tr>
            <tr><td>ต้องเจาะเลือดก่อนไหม</td><td><strong>ไม่ต้อง</strong> เพราะไม่มีการฉีดสารทึบรังสี</td></tr>
            <tr><td>ใช้เวลานานไหม เจ็บไหม</td><td>ไม่เจ็บ อยู่บนเตียงประมาณ 5-10 นาที เสร็จแล้วกลับบ้าน/ทำงานต่อได้ทันที</td></tr>
            <tr><td>ต้องนัดล่วงหน้าไหม แต่งตัวอย่างไร</td><td>แนะนำให้นัดหมายล่วงหน้า สวมเสื้อผ้าสบายตัว หลีกเลี่ยงเครื่องประดับ/โลหะบริเวณหน้าอก</td></tr>
            <tr><td>ท้อง / สงสัยว่าท้องอยู่ ตรวจได้ไหม</td><td><strong>ไม่แนะนำ</strong> เนื่องจากเป็นการตรวจที่มีรังสีเอกซเรย์ ให้แจ้งเจ้าหน้าที่ก่อนนัดหมายทุกครั้ง</td></tr>
          </tbody>
        </table>
      </div>

      <h4>4. ขอบเขตที่พยาบาลตอบทางโทรศัพท์ได้ (สำคัญมาก)</h4>
      <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:14px;margin:12px 0">
        <div style="font-weight:bold;color:#166534;margin-bottom:6px">&#10003; ตอบได้เลยทางโทรศัพท์</div>
        <ul style="margin:0;padding-left:20px;line-height:1.8">
          <li>ราคา / ระยะเวลาตรวจ / ขั้นตอนการนัดหมาย</li>
          <li>ใครเหมาะจะตรวจ (ตามหัวข้อ 2)</li>
          <li>การเตรียมตัวทั่วไป (ตามหัวข้อ 3)</li>
          <li>สถานที่ตรวจ / เอกสารที่ต้องเตรียมมา</li>
        </ul>
      </div>

      <p style="color:#6b7280;font-size:13px;margin-top:14px">ราคาและเงื่อนไขโปรแกรมอาจเปลี่ยนแปลงได้ กรุณายืนยันข้อมูลล่าสุดกับฝ่ายการตลาดหรือศูนย์หัวใจก่อนให้ข้อมูลลูกค้าเสมอ เนื้อหานี้จัดทำเพื่อการอบรมภายในเท่านั้น</p>
    `,
    quiz: [
      { q: 'หากลูกค้าตรวจแบบแพ็กเกจโปรโมชัน (คีย์ Code CHK1184) ราคาเท่าใด',
        options: ['2,900 บาท', '3,900 บาท', '4,900 บาท', '5,900 บาท'], answer: 1 },

      { q: 'การตรวจนี้ใช้เวลาบนเตียงตรวจประมาณเท่าใด',
        options: ['1-2 นาที', '30-45 นาที', '2-3 ชั่วโมง', '5-10 นาที'], answer: 3 },

      { q: 'ข้อใด "ไม่ใช่" กลุ่มที่เหมาะสมสำหรับแพ็กเกจนี้ตามที่ระบุในสื่อประชาสัมพันธ์',
        options: ['ผู้ที่มีอายุ 40 ปีขึ้นไป', 'ผู้ที่มีปัจจัยเสี่ยงต่อโรคหลอดเลือดหัวใจตีบ', 'ผู้ที่กำลังเจ็บแน่นหน้าอกรุนแรงอยู่ขณะโทรเข้ามา', 'คนไม่มีอาการที่ต้องการรู้ความเสี่ยงล่วงหน้า'], answer: 2 },

      { q: 'ลูกค้าโทรมาถามว่า "ต้องงดน้ำงดอาหารก่อนตรวจไหม" พยาบาลควรตอบว่าอย่างไร',
        options: ['ต้องงดน้ำงดอาหารอย่างน้อย 8 ชั่วโมง', 'ต้องงดเฉพาะน้ำ ดื่มได้เฉพาะอาหารเหลว', 'ไม่ทราบ ต้องให้แพทย์เป็นผู้ตอบเท่านั้น', 'โดยทั่วไปไม่ต้องงด เพราะไม่มีการฉีดสารทึบรังสี แต่แนะนำงดชา กาแฟก่อนตรวจ'], answer: 3 },

      { q: 'ลูกค้าถามว่า "ต้องหยุดยาความดัน/เบาหวานที่กินอยู่ก่อนไหม" คำตอบที่ถูกต้องคือ',
        options: ['ต้องหยุดยาทุกชนิดก่อนตรวจ 3 วัน', 'หยุดเฉพาะยาเบาหวาน', 'ไม่ต้องหยุดยา รับประทานยาประจำตามปกติ', 'ต้องปรึกษาเภสัชกรก่อนทุกครั้ง'], answer: 2 },

      { q: 'เหตุใดการตรวจนี้จึงไม่ต้องเจาะเลือดดูค่าไตก่อนตรวจ',
        options: ['เพราะเป็นการตรวจที่ไม่มีการฉีดสารทึบรังสี', 'เพราะค่าไตไม่เกี่ยวข้องกับหัวใจ', 'เพราะใช้เวลาตรวจสั้นมาก', 'เพราะเครื่อง CT รุ่นใหม่ไม่จำเป็นต้องเจาะเลือด'], answer: 0 },

      { q: 'ลูกค้าที่สงสัยว่าตนเองกำลังตั้งครรภ์อยากทำแพ็กเกจนี้ พยาบาลควรแนะนำอย่างไร',
        options: ['ทำได้ตามปกติ ไม่มีข้อห้าม', 'แนะนำว่าไม่ควรตรวจ เนื่องจากเป็นการตรวจที่มีรังสีเอกซเรย์ ให้แจ้งเจ้าหน้าที่ก่อนนัดหมาย', 'ต้องตรวจเฉพาะไตรมาสที่ 3 เท่านั้น', 'ให้ทำได้แต่ต้องใส่เสื้อตะกั่วป้องกันรังสีเพิ่ม'], answer: 1 },

      { q: 'ข้อใดเป็นคำถามที่พยาบาล "ตอบได้เลย" ทางโทรศัพท์ โดยไม่ต้องส่งต่อแพทย์',
        options: ['คะแนนที่ได้ถือว่าอันตรายหรือไม่', 'ต้องเริ่มกินยาลดไขมันหรือไม่', 'ผลตรวจแปลว่าเป็นโรคหัวใจแล้วหรือไม่', 'ราคาและขั้นตอนการนัดหมายตรวจ'], answer: 3 },

      { q: 'ลูกค้าโทรมาถามระหว่างที่กำลังมีอาการเจ็บแน่นหน้าอกอยู่ พยาบาลควรทำอย่างไรเป็นอันดับแรก',
        options: ['นัดหมายให้มาตรวจ Coronary Calcium Score โดยเร็วที่สุด', 'แนะนำให้ไปห้องฉุกเฉินทันทีหรือโทร 1669 ไม่ใช่นัดตรวจแพ็กเกจนี้', 'ให้รอดูอาการที่บ้านก่อน 1-2 วัน', 'แนะนำให้กินยาแก้ปวดแล้วโทรกลับมาใหม่'], answer: 1 },

      { q: 'เมื่อลูกค้าถามคำถามที่อยู่นอกขอบเขต เช่น "ต้องกินยาอะไร" พยาบาลควรปฏิบัติอย่างไร',
        options: ['ค้นข้อมูลจากอินเทอร์เน็ตแล้วตอบให้ลูกค้าฟัง', 'เดาคำตอบไปก่อนเพื่อไม่ให้ลูกค้ารอ', 'ปฏิเสธไม่พูดคุยและวางสายทันที', 'อธิบายว่าเรื่องนี้อยู่นอกเหนือขอบเขต และประสานส่งต่อให้แพทย์/ศูนย์หัวใจเป็นผู้ให้ข้อมูล'], answer: 3 },

      { q: 'หากลูกค้าตรวจแบบไม่ใช้แพ็กเกจ (คีย์ Code XMDCT103) ราคาเท่าใด',
        options: ['7,000 บาท', '3,900 บาท', '4,900 บาท', '5,900 บาท'], answer: 0 },
    ]
  },

  {
    id: 'c6',
    title: 'Coronary Calcium Score (CAC): หลักการ การเตรียมผู้ป่วย และการแปลผล สำหรับพยาบาลวิชาชีพ',
    desc: 'ทำความเข้าใจการตรวจหาหินปูนในหลอดเลือดหัวใจด้วย CT — วิธีคิดคะแนน Agatston การแปลผลตามช่วงคะแนน บทบาทพยาบาลในการเตรียมและให้คำแนะนำผู้รับบริการ พร้อมข้อมูลโปรแกรมตรวจของโรงพยาบาลเอกชัย',
    thumbnail: 'https://raw.githubusercontent.com/Kung54150/Med-LMS/main/c6-calcium-score-promo.jpg',
    category: 'Job Training',
    type: 'article',
    publishAt: '2026-08-28 21:00',
    reference: [
      'Agatston, A. S., Janowitz, W. R., Hildner, F. J., et al. (1990). Quantification of coronary artery calcium using ultrafast computed tomography. Journal of the American College of Cardiology, 15(4), 827-832.',
      'Golub, I. S., et al. (2023). Major global coronary artery calcium guidelines. JACC: Cardiovascular Imaging, 16(1), 98-117. สืบค้นจาก https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2022/10/04/19/19/Major-Global-Coronary-Artery',
      'Razavi, A. C., et al. (2025). Guideline-directed application of coronary artery calcium scores for primary prevention of ASCVD. JACC: Cardiovascular Imaging. สืบค้นจาก https://www.jacc.org/doi/10.1016/j.jcmg.2024.12.008',
      'Orringer, C. E., et al. (2021). The National Lipid Association scientific statement on coronary artery calcium scoring. Journal of Clinical Lipidology, 15(1), 33-60. สืบค้นจาก https://www.lipidjournal.com/article/S1933-2874(20)30342-1/fulltext',
      'สภาการพยาบาล. (ม.ป.ป.). ขอบเขตและมาตรฐานการปฏิบัติการพยาบาลและการผดุงครรภ์. สืบค้นจาก https://www.tnmc.or.th',
      'โรงพยาบาลเอกชัย. (2569). โปรแกรมตรวจ Coronary Calcium Score [สื่อประชาสัมพันธ์].'
    ],
    content: `
      <figure style="margin:0 0 18px;text-align:center">
        <img src="https://raw.githubusercontent.com/Kung54150/Med-LMS/main/c6-calcium-score-promo.jpg"
             alt="โปสเตอร์ประชาสัมพันธ์การตรวจ Coronary Calcium Score โรงพยาบาลเอกชัย ราคา 3,900 บาท"
             style="max-width:100%;height:auto;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.12)">
        <figcaption style="font-size:13px;color:#6b7280;margin-top:8px">
          ภาพที่ 1 สื่อประชาสัมพันธ์โปรแกรมตรวจ Coronary Calcium Score ของโรงพยาบาลเอกชัย
        </figcaption>
      </figure>

      <p><strong>โรคหลอดเลือดหัวใจตีบ (Coronary Artery Disease)</strong> เป็นสาเหตุการเสียชีวิตอันดับต้น ๆ ของคนไทย และผู้ป่วยจำนวนไม่น้อย<strong>ไม่มีอาการเตือนล่วงหน้า</strong> จนกระทั่งเกิดภาวะกล้ามเนื้อหัวใจขาดเลือดเฉียบพลัน การตรวจ <strong>Coronary Artery Calcium Score (CAC score)</strong> จึงถูกนำมาใช้เพื่อค้นหา "คราบหินปูน" ที่เกาะอยู่ในผนังหลอดเลือดหัวใจ ซึ่งเป็นหลักฐานโดยตรงว่ามีกระบวนการหลอดเลือดแดงแข็ง (atherosclerosis) เกิดขึ้นแล้วจริง แม้ผู้รับบริการจะยังไม่มีอาการใด ๆ</p>

      <p>พยาบาลวิชาชีพเป็นผู้ที่ผู้รับบริการพบเป็นคนแรกและคนสุดท้ายของกระบวนการตรวจ ตั้งแต่การคัดกรองความเหมาะสม การเตรียมผู้ป่วย การดูแลขณะตรวจ ไปจนถึงการอธิบายผลเบื้องต้นและให้คำแนะนำการปรับพฤติกรรม บทเรียนนี้จึงมุ่งให้พยาบาลเข้าใจ<strong>ทั้งหลักการทางเทคนิคและความหมายทางคลินิก</strong> เพื่อสื่อสารกับผู้รับบริการได้อย่างถูกต้องและมั่นใจ</p>

      <div style="background:#ecfdf5;border-left:4px solid #059669;padding:12px 14px;border-radius:8px;margin:16px 0">
        <strong>วัตถุประสงค์การเรียนรู้</strong> — เมื่อจบบทเรียนนี้ พยาบาลสามารถ
        <ol style="margin:8px 0 0;padding-left:20px">
          <li>อธิบายหลักการตรวจและวิธีคิดคะแนน Agatston ได้</li>
          <li>แปลผลคะแนน CAC ตามช่วงคะแนนและ percentile ได้</li>
          <li>ระบุผู้ที่ควรตรวจและผู้ที่ไม่ควรตรวจได้</li>
          <li>เตรียมผู้รับบริการก่อนตรวจและดูแลขณะตรวจได้อย่างถูกต้อง</li>
          <li>ให้คำแนะนำหลังทราบผลได้เหมาะสมกับระดับความเสี่ยง <strong>ภายในขอบเขตการปฏิบัติการพยาบาล</strong></li>
          <li>ระบุได้ว่าเรื่องใดต้องส่งต่อให้แพทย์ผู้รักษาเป็นผู้ตัดสินใจ</li>
        </ol>
      </div>

      <h4>1. CAC Score คืออะไร และตรวจอย่างไร</h4>
      <p>CAC score คือการวัดปริมาณ<strong>แคลเซียม (หินปูน)</strong> ที่สะสมอยู่ในผนังหลอดเลือดแดงโคโรนารี โดยใช้เครื่องเอกซเรย์คอมพิวเตอร์ (CT) ชนิด<strong>ไม่ฉีดสารทึบรังสี (non-contrast)</strong> ร่วมกับการจับสัญญาณคลื่นไฟฟ้าหัวใจ (ECG-gated) เพื่อถ่ายภาพในจังหวะที่หัวใจเคลื่อนไหวน้อยที่สุด</p>
      <p>เนื่องจากหินปูนจะเกิดขึ้นเฉพาะในบริเวณที่มีคราบไขมันหลอดเลือดแดงแข็งอยู่แล้วเท่านั้น <strong>การพบหินปูนจึงยืนยันการมีอยู่ของโรคหลอดเลือดแดงแข็ง</strong> และปริมาณหินปูนที่มากขึ้นสัมพันธ์กับความเสี่ยงต่อการเกิดเหตุการณ์ทางหัวใจในอนาคตที่สูงขึ้นอย่างชัดเจน</p>

      <table style="width:100%;border-collapse:collapse;margin:14px 0" border="1" cellpadding="8">
        <thead><tr style="background:#eff6ff"><th style="text-align:left;width:38%">ประเด็น</th><th style="text-align:left">รายละเอียด</th></tr></thead>
        <tbody>
          <tr><td>เครื่องมือ</td><td>CT scan แบบ ECG-gated ไม่ฉีดสารทึบรังสี</td></tr>
          <tr><td>ระยะเวลาอยู่บนเตียงตรวจ</td><td>ประมาณ 5-10 นาที (เวลาสแกนจริงเพียงไม่กี่วินาที)</td></tr>
          <tr><td>การกลั้นหายใจ</td><td>ต้องกลั้นหายใจได้ประมาณ 5-10 วินาที</td></tr>
          <tr><td>ปริมาณรังสี</td><td>ต่ำ ประมาณ 0.5-1.5 mSv (น้อยกว่า CT coronary angiography อย่างมาก)</td></tr>
          <tr><td>สารทึบรังสี</td><td><strong>ไม่ต้องฉีด</strong> จึงไม่ต้องกังวลเรื่องแพ้สารทึบรังสีหรือภาวะไตเสื่อมจากสารทึบรังสี</td></tr>
          <tr><td>ความเจ็บปวด</td><td>ไม่เจ็บ ไม่ต้องสอดใส่อุปกรณ์ใด ๆ เข้าร่างกาย</td></tr>
          <tr><td>ผลลัพธ์</td><td>ตัวเลขคะแนน Agatston (Agatston Unit, AU) และค่า percentile ตามอายุ/เพศ</td></tr>
        </tbody>
      </table>

      <h4>2. หลอดเลือดที่นำมาคิดคะแนน</h4>
      <p>คะแนนรวมได้จากการบวกคะแนนของรอยโรคหินปูนในหลอดเลือดโคโรนารีหลัก <strong>4 เส้น</strong> เข้าด้วยกัน</p>

      <svg viewBox="0 0 700 260" style="width:100%;max-width:700px;height:auto;font-family:inherit;display:block;margin:10px auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="แผนภาพหลอดเลือดโคโรนารีหลัก 4 เส้นที่ใช้คิดคะแนน">
        <rect x="0" y="0" width="700" height="260" fill="#f8fafc" rx="10"/>
        <path d="M300 40 Q250 60 250 110 Q250 190 320 215 Q390 190 390 110 Q390 60 340 40 Z" fill="#fee2e2" stroke="#ef4444" stroke-width="2"/>
        <text x="320" y="130" text-anchor="middle" font-size="13" fill="#991b1b">หัวใจ</text>
        <circle cx="320" cy="45" r="6" fill="#dc2626"/>
        <text x="320" y="30" text-anchor="middle" font-size="12" fill="#1f2937">Aorta</text>
        <line x1="314" y1="48" x2="215" y2="70" stroke="#dc2626" stroke-width="3"/>
        <line x1="215" y1="70" x2="150" y2="150" stroke="#dc2626" stroke-width="3"/>
        <line x1="215" y1="70" x2="205" y2="175" stroke="#dc2626" stroke-width="3"/>
        <line x1="326" y1="48" x2="440" y2="95" stroke="#dc2626" stroke-width="3"/>
        <line x1="440" y1="95" x2="455" y2="180" stroke="#dc2626" stroke-width="3"/>
        <g font-size="12" fill="#1f2937">
          <rect x="150" y="42" width="118" height="22" rx="5" fill="#fff" stroke="#dc2626"/>
          <text x="209" y="57" text-anchor="middle">LM (Left main)</text>
          <rect x="60" y="152" width="122" height="22" rx="5" fill="#fff" stroke="#dc2626"/>
          <text x="121" y="167" text-anchor="middle">LAD</text>
          <rect x="150" y="180" width="122" height="22" rx="5" fill="#fff" stroke="#dc2626"/>
          <text x="211" y="195" text-anchor="middle">LCx (Circumflex)</text>
          <rect x="452" y="72" width="150" height="22" rx="5" fill="#fff" stroke="#dc2626"/>
          <text x="527" y="87" text-anchor="middle">RCA (Right coronary)</text>
        </g>
        <text x="350" y="245" text-anchor="middle" font-size="12" fill="#6b7280">คะแนนรวม = ผลบวกคะแนนหินปูนของ LM + LAD + LCx + RCA</text>
      </svg>
      <p style="font-size:13px;color:#6b7280;text-align:center;margin-top:-4px">ภาพที่ 2 หลอดเลือดโคโรนารีหลัก 4 เส้นที่นำมาคิดคะแนน Agatston</p>

      <h4>3. วิธีคิดคะแนน Agatston</h4>
      <p>วิธีของ Agatston (ค.ศ. 1990) นับเฉพาะจุดที่มีความหนาแน่นตั้งแต่ <strong>130 Hounsfield Unit (HU) ขึ้นไป</strong> และมีขนาดพื้นที่ตั้งแต่ประมาณ 1 ตารางมิลลิเมตรขึ้นไป จากนั้นคำนวณคะแนนของแต่ละรอยโรคด้วยสูตร</p>
      <p style="text-align:center;background:#eff6ff;padding:12px;border-radius:8px;font-size:16px"><strong>คะแนนรอยโรค = พื้นที่ของรอยโรค (ตร.มม.) &times; ค่าถ่วงน้ำหนักความหนาแน่น</strong></p>

      <svg viewBox="0 0 700 250" style="width:100%;max-width:700px;height:auto;font-family:inherit;display:block;margin:10px auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="แผนภาพค่าถ่วงน้ำหนักความหนาแน่นตามค่า Hounsfield Unit">
        <rect x="0" y="0" width="700" height="250" fill="#f8fafc" rx="10"/>
        <text x="350" y="28" text-anchor="middle" font-size="14" fill="#1f2937" font-weight="bold">ค่าถ่วงน้ำหนักความหนาแน่น (Density factor)</text>
        <g font-size="13">
          <rect x="40"  y="55" width="140" height="70" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>
          <text x="110" y="80"  text-anchor="middle" fill="#1e3a5f">130-199 HU</text>
          <text x="110" y="108" text-anchor="middle" font-size="22" font-weight="bold" fill="#1d4ed8">&times; 1</text>
          <rect x="196" y="55" width="140" height="70" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
          <text x="266" y="80"  text-anchor="middle" fill="#78350f">200-299 HU</text>
          <text x="266" y="108" text-anchor="middle" font-size="22" font-weight="bold" fill="#b45309">&times; 2</text>
          <rect x="352" y="55" width="140" height="70" rx="8" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
          <text x="422" y="80"  text-anchor="middle" fill="#7c2d12">300-399 HU</text>
          <text x="422" y="108" text-anchor="middle" font-size="22" font-weight="bold" fill="#c2410c">&times; 3</text>
          <rect x="508" y="55" width="140" height="70" rx="8" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
          <text x="578" y="80"  text-anchor="middle" fill="#7f1d1d">&#8805; 400 HU</text>
          <text x="578" y="108" text-anchor="middle" font-size="22" font-weight="bold" fill="#b91c1c">&times; 4</text>
        </g>
        <rect x="40" y="150" width="608" height="72" rx="8" fill="#fff" stroke="#94a3b8" stroke-dasharray="5 4"/>
        <text x="60" y="174" font-size="13" fill="#1f2937" font-weight="bold">ตัวอย่างการคำนวณ</text>
        <text x="60" y="196" font-size="13" fill="#374151">รอยโรคที่ LAD พื้นที่ 6 ตร.มม. ความหนาแน่นสูงสุด 350 HU (ค่าถ่วงน้ำหนัก = 3)</text>
        <text x="60" y="214" font-size="13" fill="#b91c1c" font-weight="bold">คะแนนของรอยโรคนี้ = 6 &times; 3 = 18 AU</text>
      </svg>
      <p style="font-size:13px;color:#6b7280;text-align:center;margin-top:-4px">ภาพที่ 3 ค่าถ่วงน้ำหนักความหนาแน่นและตัวอย่างการคำนวณคะแนน Agatston</p>

      <p><strong>ข้อสังเกตสำคัญสำหรับพยาบาล:</strong> คะแนน Agatston <em>ไม่ใช่</em> ร้อยละของการตีบ ผู้รับบริการจำนวนมากเข้าใจผิดว่า "คะแนน 200 แปลว่าตีบ 200 หน่วย" หรือ "ตีบ 20%" ซึ่งไม่ถูกต้อง คะแนนนี้บอกเพียง<strong>ปริมาณหินปูนสะสม</strong> อันสะท้อน<strong>ภาระโรคหลอดเลือดแดงแข็งโดยรวม</strong> เท่านั้น การจะทราบว่าตีบกี่เปอร์เซ็นต์ต้องอาศัยการตรวจอื่น เช่น CT coronary angiography หรือการฉีดสีสวนหัวใจ</p>

      <h4>4. การแปลผลตามช่วงคะแนน</h4>

      <svg viewBox="0 0 720 190" style="width:100%;max-width:720px;height:auto;font-family:inherit;display:block;margin:10px auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="แถบระดับความเสี่ยงตามช่วงคะแนน CAC">
        <rect x="0" y="0" width="720" height="190" fill="#f8fafc" rx="10"/>
        <text x="360" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="#1f2937">ระดับปริมาณหินปูนและความเสี่ยงโรคหลอดเลือดหัวใจ</text>
        <g>
          <rect x="30"  y="46" width="126" height="52" rx="7" fill="#22c55e"/>
          <rect x="162" y="46" width="126" height="52" rx="7" fill="#a3e635"/>
          <rect x="294" y="46" width="126" height="52" rx="7" fill="#facc15"/>
          <rect x="426" y="46" width="126" height="52" rx="7" fill="#f97316"/>
          <rect x="558" y="46" width="132" height="52" rx="7" fill="#dc2626"/>
        </g>
        <g font-size="15" font-weight="bold" fill="#ffffff" text-anchor="middle">
          <text x="93"  y="70">0</text>
          <text x="225" y="70">1 - 10</text>
          <text x="357" y="70">11 - 100</text>
          <text x="489" y="70">101 - 400</text>
          <text x="624" y="70">&gt; 400</text>
        </g>
        <g font-size="12" fill="#ffffff" text-anchor="middle">
          <text x="93"  y="88">ไม่พบหินปูน</text>
          <text x="225" y="88">น้อยมาก</text>
          <text x="357" y="88">น้อย</text>
          <text x="489" y="88">ปานกลาง</text>
          <text x="624" y="88">มาก / รุนแรง</text>
        </g>
        <g font-size="12" fill="#374151" text-anchor="middle">
          <text x="93"  y="122">ความเสี่ยง</text><text x="93"  y="138">ต่ำมาก</text>
          <text x="225" y="122">ความเสี่ยง</text><text x="225" y="138">ต่ำ</text>
          <text x="357" y="122">ความเสี่ยง</text><text x="357" y="138">ปานกลาง</text>
          <text x="489" y="122">ความเสี่ยง</text><text x="489" y="138">ค่อนข้างสูง</text>
          <text x="624" y="122">ความเสี่ยง</text><text x="624" y="138">สูง</text>
        </g>
        <line x1="30" y1="156" x2="690" y2="156" stroke="#94a3b8" stroke-width="2"/>
        <polygon points="690,156 682,151 682,161" fill="#94a3b8"/>
        <text x="360" y="177" text-anchor="middle" font-size="12" fill="#6b7280">คะแนนยิ่งสูง โอกาสเกิดเหตุการณ์ทางหัวใจในอนาคตยิ่งเพิ่มขึ้น</text>
      </svg>
      <p style="font-size:13px;color:#6b7280;text-align:center;margin-top:-4px">ภาพที่ 4 การจัดกลุ่มระดับคะแนน CAC และความเสี่ยงที่สัมพันธ์กัน</p>

      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:560px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff">
            <th style="text-align:left">คะแนน (AU)</th><th style="text-align:left">ปริมาณหินปูน</th>
            <th style="text-align:left">ความหมายทางคลินิก</th><th style="text-align:left">สิ่งที่พยาบาลปฏิบัติได้</th>
          </tr></thead>
          <tbody>
            <tr style="background:#f0fdf4"><td><strong>0</strong></td><td>ไม่พบ</td><td>ความเสี่ยงต่ำมาก ("Power of Zero")</td><td>ชื่นชมและเสริมแรงพฤติกรรมสุขภาพที่ดี อธิบายว่าคะแนน 0 ไม่ได้แปลว่าปลอดภัยตลอดไป ย้ำการควบคุมปัจจัยเสี่ยงเดิมและการตรวจสุขภาพตามนัด</td></tr>
            <tr><td><strong>1 - 10</strong></td><td>น้อยมาก</td><td>เริ่มมีหลอดเลือดแดงแข็งแล้ว</td><td>ให้ความรู้เรื่องการปรับพฤติกรรมอย่างจริงจัง ประเมินปัจจัยเสี่ยงร่วมและบันทึกส่งต่อแพทย์</td></tr>
            <tr><td><strong>11 - 100</strong></td><td>น้อย</td><td>มีโรคหลอดเลือดแดงแข็งชัดเจน ความเสี่ยงปานกลาง</td><td>ให้คำแนะนำการปรับพฤติกรรมเข้มข้นขึ้น ประสานให้ผู้รับบริการได้พบแพทย์เพื่อวางแผนการดูแลต่อเนื่อง</td></tr>
            <tr style="background:#fff7ed"><td><strong>101 - 400</strong></td><td>ปานกลาง</td><td>ความเสี่ยงค่อนข้างสูง</td><td>ประสานนัดพบแพทย์โดยไม่ล่าช้า ให้ความรู้เรื่องการควบคุมความดัน น้ำตาล การงดบุหรี่ และสอนอาการเตือนที่ต้องรีบมาโรงพยาบาล</td></tr>
            <tr style="background:#fef2f2"><td><strong>&gt; 400</strong></td><td>มาก</td><td>ความเสี่ยงสูง มีโอกาสพบหลอดเลือดตีบอย่างมีนัยสำคัญ</td><td>แจ้งผู้เกี่ยวข้องและประสานส่งต่อแพทย์เฉพาะทางหัวใจโดยเร็ว ติดตามให้ผู้รับบริการมาตามนัดจริง เน้นย้ำอาการเตือนและเบอร์ฉุกเฉิน</td></tr>
          </tbody>
        </table>
      </div>

      <h4>5. ค่า Percentile — เมื่อคะแนนดิบยังไม่พอ</h4>
      <p>คะแนนดิบเพียงอย่างเดียวอาจทำให้ตีความคลาดเคลื่อน เพราะปริมาณหินปูนเพิ่มขึ้นตามอายุตามธรรมชาติ คะแนน 80 ในชายอายุ 75 ปี ถือว่า<strong>ไม่มากผิดปกติ</strong> แต่คะแนน 80 ในชายอายุ 42 ปี ถือว่า<strong>สูงผิดปกติอย่างมาก</strong> จึงมีการรายงานค่า <strong>percentile</strong> เทียบกับประชากรที่มีอายุและเพศเดียวกันควบคู่ไปด้วยเสมอ</p>
      <p>โดยทั่วไป <strong>คะแนนตั้งแต่ percentile ที่ 75 ขึ้นไป</strong> ถือว่าสูงกว่าที่ควรเป็นสำหรับอายุและเพศนั้น และเป็นสัญญาณให้ดูแลเชิงรุกมากขึ้น แม้คะแนนดิบจะยังไม่สูงมากก็ตาม</p>

      <h4>6. ใครควรตรวจ และใครไม่ควรตรวจ</h4>
      <div style="display:flex;flex-wrap:wrap;gap:14px;margin:12px 0">
        <div style="flex:1 1 300px;background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:14px">
          <div style="font-weight:bold;color:#166534;margin-bottom:6px">&#10003; กลุ่มที่เหมาะสมจะตรวจ</div>
          <ul style="margin:0;padding-left:20px">
            <li>ผู้ที่มีอายุ <strong>40 ปีขึ้นไป</strong> (ชาย) หรือ 45 ปีขึ้นไป (หญิง) ที่ยังไม่มีอาการ</li>
            <li>ผู้ที่มีปัจจัยเสี่ยงต่อโรคหลอดเลือดหัวใจตีบ เช่น ความดันโลหิตสูง เบาหวาน ไขมันในเลือดสูง สูบบุหรี่ อ้วนลงพุง</li>
            <li>ผู้ที่มีประวัติครอบครัวเป็นโรคหัวใจก่อนวัยอันควร</li>
            <li>ผู้ที่ประเมินความเสี่ยงเบื้องต้นแล้วอยู่ในระดับ<strong>ก้ำกึ่งหรือปานกลาง</strong> ซึ่งแพทย์ต้องการข้อมูลเพิ่มเพื่อวางแผนการดูแล</li>
            <li>ผู้ที่ไม่มีอาการ แต่ต้องการทราบความเสี่ยงล่วงหน้าเพื่อวางแผนดูแลสุขภาพ</li>
          </ul>
        </div>
        <div style="flex:1 1 300px;background:#fef2f2;border:1px solid #fca5a5;border-radius:10px;padding:14px">
          <div style="font-weight:bold;color:#991b1b;margin-bottom:6px">&#10007; กลุ่มที่ไม่ควร / ไม่ได้ประโยชน์</div>
          <ul style="margin:0;padding-left:20px">
            <li>ผู้ที่<strong>กำลังมีอาการเจ็บแน่นหน้าอกเฉียบพลัน</strong> ต้องส่งประเมินภาวะฉุกเฉินทันที ไม่ใช่ส่งตรวจ CAC</li>
            <li>ผู้ที่<strong>ทราบว่าเป็นโรคหลอดเลือดหัวใจอยู่แล้ว</strong> เคยใส่ขดลวด หรือเคยผ่าตัดทำทางเบี่ยงหลอดเลือดหัวใจ (ต้องได้รับการรักษาเต็มรูปแบบอยู่แล้ว คะแนนไม่เพิ่มข้อมูลในการตัดสินใจ)</li>
            <li>ผู้ที่แพทย์ประเมินแล้วว่ามีความเสี่ยงสูงมากอยู่แล้ว และมีแผนการรักษาชัดเจนโดยไม่ต้องรอผลคะแนน</li>
            <li><strong>สตรีตั้งครรภ์</strong> หรือสงสัยว่าตั้งครรภ์</li>
            <li>ผู้ที่อายุน้อยมากและไม่มีปัจจัยเสี่ยงใด ๆ (โอกาสพบหินปูนต่ำ ไม่คุ้มกับรังสีที่ได้รับ)</li>
          </ul>
        </div>
      </div>

      <h4>7. ขอบเขตบทบาทพยาบาลในการนำผลไปใช้</h4>
      <p>ผลคะแนน CAC เป็นข้อมูลที่ <strong>แพทย์ผู้รักษา</strong> นำไปประกอบการวางแผนการรักษาร่วมกับปัจจัยเสี่ยงอื่น ๆ ของผู้รับบริการ <strong>การตัดสินใจเรื่องการใช้ยาทุกชนิดอยู่นอกขอบเขตการปฏิบัติของพยาบาล</strong> บทบาทของพยาบาลคือการทำให้ผู้รับบริการ<strong>เข้าใจผลตรวจอย่างถูกต้อง</strong> ได้รับความรู้ในการดูแลตนเอง และ<strong>เข้าถึงแพทย์ได้ทันเวลา</strong></p>

      <svg viewBox="0 0 720 300" style="width:100%;max-width:720px;height:auto;font-family:inherit;display:block;margin:10px auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="แผนภาพเปรียบเทียบขอบเขตบทบาทพยาบาลกับบทบาทแพทย์">
        <rect x="0" y="0" width="720" height="300" fill="#f8fafc" rx="10"/>
        <rect x="20" y="18" width="330" height="264" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
        <rect x="20" y="18" width="330" height="38" rx="10" fill="#16a34a"/>
        <text x="185" y="43" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffffff">พยาบาลปฏิบัติได้</text>
        <g font-size="12.5" fill="#14532d">
          <text x="38" y="80">&#10003; อธิบายว่าคะแนนหมายถึงปริมาณหินปูน</text>
          <text x="38" y="102">&#10003; แก้ความเข้าใจผิดว่าคะแนน = ร้อยละการตีบ</text>
          <text x="38" y="124">&#10003; ให้ความรู้เรื่องอาหาร ออกกำลังกาย งดบุหรี่</text>
          <text x="38" y="146">&#10003; ประเมินและบันทึกปัจจัยเสี่ยงร่วม</text>
          <text x="38" y="168">&#10003; ส่งเสริมความร่วมมือในการใช้ยาตามแพทย์สั่ง</text>
          <text x="38" y="190">&#10003; สอนอาการเตือนและการโทร 1669</text>
          <text x="38" y="212">&#10003; ประสานนัดพบแพทย์และติดตามการมาตามนัด</text>
          <text x="38" y="234">&#10003; ดูแลความลับของข้อมูลสุขภาพ</text>
          <text x="38" y="256">&#10003; ให้กำลังใจและลดความวิตกกังวล</text>
        </g>
        <rect x="370" y="18" width="330" height="264" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
        <rect x="370" y="18" width="330" height="38" rx="10" fill="#dc2626"/>
        <text x="535" y="43" text-anchor="middle" font-size="14" font-weight="bold" fill="#ffffff">ต้องส่งต่อแพทย์เท่านั้น</text>
        <g font-size="12.5" fill="#7f1d1d">
          <text x="388" y="84">&#10007; ตัดสินใจว่าต้องเริ่มยาหรือไม่</text>
          <text x="388" y="108">&#10007; เลือกชนิดยา ขนาดยา หรือปรับขนาดยา</text>
          <text x="388" y="132">&#10007; แนะนำให้ผู้รับบริการหยุดยาหรือลดยาเอง</text>
          <text x="388" y="156">&#10007; วินิจฉัยว่าเป็นโรคหลอดเลือดหัวใจตีบ</text>
          <text x="388" y="180">&#10007; ระบุว่าหลอดเลือดตีบกี่เปอร์เซ็นต์</text>
          <text x="388" y="204">&#10007; สั่งตรวจเพิ่มเติม เช่น CTA หรือสวนหัวใจ</text>
          <text x="388" y="228">&#10007; กำหนดว่าต้องตรวจ CAC ซ้ำเมื่อใด</text>
          <text x="388" y="252">&#10007; พยากรณ์โรครายบุคคลให้ผู้รับบริการ</text>
        </g>
      </svg>
      <p style="font-size:13px;color:#6b7280;text-align:center;margin-top:-4px">ภาพที่ 5 ขอบเขตบทบาทพยาบาลเทียบกับสิ่งที่ต้องส่งต่อแพทย์ผู้รักษา</p>

      <p><strong>ลำดับการปฏิบัติของพยาบาลเมื่อผลตรวจออก</strong></p>

      <svg viewBox="0 0 720 130" style="width:100%;max-width:720px;height:auto;font-family:inherit;display:block;margin:10px auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ลำดับการปฏิบัติของพยาบาลเมื่อผลตรวจออก">
        <defs><marker id="arrN6" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 Z" fill="#0284c7"/></marker></defs>
        <rect x="0" y="0" width="720" height="130" fill="#f8fafc" rx="10"/>
        <g font-size="12" fill="#0c4a6e">
          <rect x="16" y="34" width="140" height="62" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="86" y="58" text-anchor="middle" font-weight="bold">1. รับทราบผล</text>
          <text x="86" y="78" text-anchor="middle">ตรวจสอบความถูกต้อง</text>
          <rect x="188" y="34" width="140" height="62" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="258" y="52" text-anchor="middle" font-weight="bold">2. อธิบายความหมาย</text>
          <text x="258" y="70" text-anchor="middle">ในขอบเขตข้อมูลทั่วไป</text>
          <text x="258" y="86" text-anchor="middle">ไม่วินิจฉัย ไม่แนะนำยา</text>
          <rect x="360" y="34" width="140" height="62" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="430" y="52" text-anchor="middle" font-weight="bold">3. ให้ความรู้</text>
          <text x="430" y="70" text-anchor="middle">ปรับพฤติกรรม</text>
          <text x="430" y="86" text-anchor="middle">และอาการเตือน</text>
          <rect x="532" y="34" width="172" height="62" rx="9" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="618" y="52" text-anchor="middle" font-weight="bold" fill="#1e3a8a">4. ประสานส่งต่อแพทย์</text>
          <text x="618" y="70" text-anchor="middle" fill="#1e3a8a">นัดหมาย บันทึก</text>
          <text x="618" y="86" text-anchor="middle" fill="#1e3a8a">และติดตามผล</text>
        </g>
        <line x1="156" y1="65" x2="184" y2="65" stroke="#0284c7" stroke-width="2" marker-end="url(#arrN6)"/>
        <line x1="328" y1="65" x2="356" y2="65" stroke="#0284c7" stroke-width="2" marker-end="url(#arrN6)"/>
        <line x1="500" y1="65" x2="528" y2="65" stroke="#0284c7" stroke-width="2" marker-end="url(#arrN6)"/>
        <text x="360" y="118" text-anchor="middle" font-size="12" fill="#6b7280">ทุกคำถามที่เกี่ยวกับยา การวินิจฉัย หรือการรักษา ให้ส่งต่อแพทย์ผู้รักษาเสมอ</text>
      </svg>
      <p style="font-size:13px;color:#6b7280;text-align:center;margin-top:-4px">ภาพที่ 6 ลำดับการปฏิบัติของพยาบาลเมื่อได้รับผลคะแนน CAC</p>

      <div style="background:#fef9c3;border-left:4px solid #f59e0b;padding:12px 14px;border-radius:8px;margin:14px 0">
        <strong>ข้อควรระวังที่พยาบาลต้องจำ:</strong> คะแนน CAC เป็น 0 <strong>ไม่ได้แปลว่าไม่ต้องดูแลรักษาต่อ</strong> ผู้ที่เป็นเบาหวาน สูบบุหรี่ หรือมีประวัติครอบครัวเป็นโรคหัวใจก่อนวัยอันควร ยังคงต้องได้รับการดูแลตามแผนการรักษาเดิม หากผู้รับบริการบอกว่าจะขอหยุดยาเพราะเห็นว่าคะแนนเป็น 0 พยาบาลต้อง<strong>ทัดทานและประสานให้พบแพทย์ผู้รักษาก่อนเสมอ</strong> ห้ามให้คำแนะนำเรื่องการปรับหรือหยุดยาด้วยตนเองโดยเด็ดขาด
      </div>

      <h4>8. ข้อจำกัดของการตรวจที่ต้องอธิบายให้ผู้รับบริการเข้าใจ</h4>
      <ul>
        <li><strong>ตรวจไม่พบคราบไขมันชนิดอ่อน (soft plaque)</strong> — CAC เห็นเฉพาะส่วนที่มีหินปูนแล้วเท่านั้น ผู้ป่วยอายุน้อยที่มีคราบไขมันอ่อนซึ่งยังไม่เกิดหินปูน อาจได้คะแนน 0 ทั้งที่มีความเสี่ยง ดังนั้น<strong>คะแนน 0 ไม่ได้แปลว่าปลอดภัย 100%</strong> โดยเฉพาะผู้ที่สูบบุหรี่หรืออายุน้อย</li>
        <li><strong>บอกระดับการตีบไม่ได้</strong> — คะแนนสูงไม่ได้แปลว่าตีบมากจนต้องทำบอลลูน และคะแนนต่ำก็ไม่ได้รับประกันว่าไม่มีการตีบ</li>
        <li><strong>ไม่ใช่การตรวจสำหรับภาวะฉุกเฉิน</strong> — ผู้ที่เจ็บแน่นหน้าอกอยู่ ต้องประเมินด้วย ECG และเอนไซม์หัวใจ ไม่ใช่ CAC</li>
        <li><strong>คะแนนไม่ได้ลดลงแม้การรักษาจะได้ผลดี</strong> — เมื่อคราบไขมันมีความเสถียรมากขึ้น หินปูนจะหนาแน่นขึ้น คะแนนจึงอาจ<strong>เพิ่มขึ้น</strong>ได้ทั้งที่ผู้รับบริการดูแลตนเองได้ดี จึงไม่ใช้การตรวจซ้ำเพื่อวัดผลการรักษา และพยาบาลไม่ควรตีความคะแนนที่เพิ่มขึ้นว่าเป็นความล้มเหลวของการดูแล</li>
        <li><strong>มีการได้รับรังสี</strong> แม้ปริมาณจะต่ำ จึงไม่ควรตรวจซ้ำโดยไม่มีข้อบ่งชี้</li>
      </ul>

      <h4>9. บทบาทพยาบาลในกระบวนการตรวจ</h4>

      <svg viewBox="0 0 720 220" style="width:100%;max-width:720px;height:auto;font-family:inherit;display:block;margin:10px auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ไทม์ไลน์บทบาทพยาบาลก่อน ระหว่าง และหลังการตรวจ">
        <rect x="0" y="0" width="720" height="220" fill="#f8fafc" rx="10"/>
        <line x1="40" y1="42" x2="680" y2="42" stroke="#0ea5e9" stroke-width="4"/>
        <circle cx="140" cy="42" r="13" fill="#0ea5e9"/><text x="140" y="47" text-anchor="middle" font-size="13" fill="#fff" font-weight="bold">1</text>
        <circle cx="360" cy="42" r="13" fill="#0ea5e9"/><text x="360" y="47" text-anchor="middle" font-size="13" fill="#fff" font-weight="bold">2</text>
        <circle cx="580" cy="42" r="13" fill="#0ea5e9"/><text x="580" y="47" text-anchor="middle" font-size="13" fill="#fff" font-weight="bold">3</text>
        <rect x="30" y="66" width="220" height="138" rx="9" fill="#fff" stroke="#0ea5e9" stroke-width="2"/>
        <text x="140" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="#075985">ก่อนตรวจ</text>
        <g font-size="12" fill="#374151">
          <text x="44" y="110">&#8226; ยืนยันตัวตนและข้อบ่งชี้</text>
          <text x="44" y="130">&#8226; ซักประวัติตั้งครรภ์</text>
          <text x="44" y="150">&#8226; ถอดโลหะ/สร้อย/เสื้อชั้นในโครง</text>
          <text x="44" y="170">&#8226; ฝึกกลั้นหายใจ 5-10 วินาที</text>
          <text x="44" y="190">&#8226; วัดสัญญาณชีพ ชีพจร</text>
        </g>
        <rect x="250" y="66" width="220" height="138" rx="9" fill="#fff" stroke="#0ea5e9" stroke-width="2"/>
        <text x="360" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="#075985">ระหว่างตรวจ</text>
        <g font-size="12" fill="#374151">
          <text x="264" y="110">&#8226; ติดอิเล็กโทรด ECG ให้แนบสนิท</text>
          <text x="264" y="130">&#8226; จัดท่านอนหงาย ยกแขนเหนือศีรษะ</text>
          <text x="264" y="150">&#8226; อธิบายเสียงเครื่องและคำสั่งหายใจ</text>
          <text x="264" y="170">&#8226; เฝ้าสังเกตอาการ ให้กำลังใจ</text>
          <text x="264" y="190">&#8226; ดูแลความเป็นส่วนตัวและความอบอุ่น</text>
        </g>
        <rect x="470" y="66" width="220" height="138" rx="9" fill="#fff" stroke="#0ea5e9" stroke-width="2"/>
        <text x="580" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="#075985">หลังตรวจ</text>
        <g font-size="12" fill="#374151">
          <text x="484" y="110">&#8226; กลับบ้าน/ทำกิจวัตรได้ตามปกติ</text>
          <text x="484" y="130">&#8226; ไม่ต้องดื่มน้ำมากเป็นพิเศษ</text>
          <text x="484" y="150">&#8226; นัดฟังผลกับแพทย์</text>
          <text x="484" y="170">&#8226; ให้คำแนะนำปรับพฤติกรรม</text>
          <text x="484" y="190">&#8226; เน้นย้ำอาการที่ต้องรีบมาพบแพทย์</text>
        </g>
      </svg>
      <p style="font-size:13px;color:#6b7280;text-align:center;margin-top:-4px">ภาพที่ 7 บทบาทพยาบาลในแต่ละช่วงของการตรวจ CAC score</p>

      <p><strong>ประเด็นการเตรียมผู้ป่วยที่ถูกถามบ่อย</strong></p>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:520px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff"><th style="text-align:left;width:34%">คำถาม</th><th style="text-align:left">คำตอบที่ถูกต้อง</th></tr></thead>
          <tbody>
            <tr><td>ต้องงดน้ำงดอาหารไหม</td><td>โดยทั่วไป<strong>ไม่จำเป็น</strong> เพราะไม่ได้ฉีดสารทึบรังสี แต่ให้ปฏิบัติตามระเบียบของหน่วยตรวจ บางแห่งแนะนำงดชา กาแฟ เครื่องดื่มชูกำลังก่อนตรวจ เพื่อไม่ให้ชีพจรเร็ว</td></tr>
            <tr><td>ต้องเจาะเลือดดูค่าไตก่อนไหม</td><td><strong>ไม่ต้อง</strong> เพราะไม่มีการฉีดสารทึบรังสี ต่างจาก CT coronary angiography</td></tr>
            <tr><td>ต้องหยุดยาประจำไหม</td><td><strong>ไม่ต้องหยุด</strong> ให้รับประทานยาประจำตามปกติ</td></tr>
            <tr><td>ชีพจรเร็วมีผลไหม</td><td>ชีพจรที่เร็วหรือเต้นผิดจังหวะทำให้ภาพเบลอและคะแนนคลาดเคลื่อนได้ บางแห่งอาจพิจารณาให้ยาชะลอหัวใจตามคำสั่งแพทย์ แต่โดยทั่วไป CAC ไม่ต้องคุมชีพจรเข้มงวดเท่าการทำ CT coronary angiography</td></tr>
            <tr><td>เจ็บไหม ใช้เวลานานไหม</td><td>ไม่เจ็บ ไม่ต้องฉีดยา อยู่บนเตียงประมาณ 5-10 นาที กลับบ้านได้ทันที</td></tr>
            <tr><td>ตรวจซ้ำได้บ่อยแค่ไหน</td><td>ไม่ควรตรวจซ้ำพร่ำเพรื่อ กรณีคะแนนเป็น 0 มักนัดประเมินซ้ำในอีกประมาณ 3-7 ปี ตามดุลยพินิจแพทย์</td></tr>
          </tbody>
        </table>
      </div>

      <h4>10. เปรียบเทียบกับการตรวจหัวใจอื่น</h4>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;margin:10px 0;min-width:620px" border="1" cellpadding="8">
          <thead><tr style="background:#eff6ff">
            <th style="text-align:left">การตรวจ</th><th style="text-align:left">ตอบคำถามอะไร</th><th style="text-align:left">สารทึบรังสี</th><th style="text-align:left">เหมาะกับใคร</th>
          </tr></thead>
          <tbody>
            <tr><td><strong>CAC score</strong></td><td>มีคราบหินปูนมากน้อยเพียงใด เสี่ยงในอนาคตแค่ไหน</td><td>ไม่ต้องฉีด</td><td>ผู้<strong>ไม่มีอาการ</strong> ที่ต้องการประเมินความเสี่ยง</td></tr>
            <tr><td>CT coronary angiography</td><td>หลอดเลือดตีบตรงไหน ตีบกี่เปอร์เซ็นต์</td><td>ต้องฉีด</td><td>ผู้มีอาการสงสัยหลอดเลือดหัวใจตีบ</td></tr>
            <tr><td>Exercise stress test</td><td>มีภาวะกล้ามเนื้อหัวใจขาดเลือดขณะออกแรงหรือไม่</td><td>ไม่ต้องฉีด</td><td>ผู้มีอาการ ที่เดินสายพานได้</td></tr>
            <tr><td>Coronary angiogram (สวนหัวใจ)</td><td>มาตรฐานสูงสุดในการดูการตีบ และรักษาได้ในคราวเดียว</td><td>ต้องฉีด</td><td>ผู้ที่มีข้อบ่งชี้ชัดเจน หรือต้องการรักษา</td></tr>
          </tbody>
        </table>
      </div>

      <h4>11. การให้คำแนะนำหลังทราบผล</h4>
      <p>ไม่ว่าคะแนนจะออกมาเท่าใด สิ่งที่พยาบาลต้องสื่อสารเหมือนกันเสมอคือ <strong>การปรับพฤติกรรมเป็นรากฐานของการป้องกันทุกระดับความเสี่ยง</strong></p>
      <ul>
        <li><strong>งดบุหรี่และบุหรี่ไฟฟ้าโดยเด็ดขาด</strong> — เป็นปัจจัยเสี่ยงที่แก้ไขได้และให้ผลลัพธ์เร็วที่สุด</li>
        <li>ควบคุมความดันโลหิต ระดับน้ำตาล และไขมันในเลือดให้ได้ตามเป้าหมายที่แพทย์กำหนด</li>
        <li>ออกกำลังกายระดับปานกลางอย่างน้อย 150 นาทีต่อสัปดาห์ ตามที่สภาพร่างกายเอื้ออำนวย</li>
        <li>รับประทานอาหารลดไขมันอิ่มตัว ลดโซเดียม เพิ่มผักผลไม้และธัญพืชไม่ขัดสี</li>
        <li>ควบคุมน้ำหนักและรอบเอว จัดการความเครียด นอนหลับให้เพียงพอ</li>
        <li><strong>รับประทานยาต่อเนื่องตามแพทย์สั่ง</strong> ไม่หยุดยาเองแม้คะแนนจะต่ำ</li>
      </ul>
      <p style="background:#fef2f2;border-left:4px solid #dc2626;padding:12px 14px;border-radius:8px">
        <strong>อาการที่ต้องรีบมาพบแพทย์ทันที (ต้องสอนผู้รับบริการทุกราย):</strong> เจ็บแน่นหน้าอกเหมือนถูกกดทับ ร้าวไปกราม แขนซ้าย หรือหลัง เหนื่อยหอบผิดปกติ ใจสั่น เหงื่อแตก หน้ามืดหรือเป็นลม โดยเฉพาะเมื่อเกิดขณะออกแรงหรือเป็นนานเกิน 15-20 นาที ให้โทร <strong>1669</strong> หรือมาห้องฉุกเฉินทันที <em>อย่ารอผลตรวจใด ๆ</em>
      </p>

      <h4>12. โปรแกรมตรวจของโรงพยาบาลเอกชัย</h4>
      <div style="background:linear-gradient(135deg,#065f46,#0f766e);color:#fff;border-radius:12px;padding:18px;margin:14px 0">
        <div style="font-size:18px;font-weight:bold;margin-bottom:4px">Coronary Calcium Score</div>
        <div style="opacity:.9;margin-bottom:12px">รู้ความเสี่ยงโรคหัวใจง่าย ๆ ในไม่กี่นาที — ตรวจเร็ว ไม่เจ็บ อย่ารอให้หัวใจเตือน</div>
        <div style="display:inline-block;background:#fbbf24;color:#78350f;font-size:22px;font-weight:bold;padding:8px 20px;border-radius:8px">ราคา 3,900 บาท</div>
        <div style="margin-top:14px;font-weight:bold">ใครควรตรวจ Calcium Score ?</div>
        <ul style="margin:6px 0 0;padding-left:20px;line-height:1.8">
          <li>ผู้ที่มีอายุ 40 ปี ขึ้นไป</li>
          <li>ผู้ที่มีปัจจัยเสี่ยงต่อการเป็นโรคหลอดเลือดหัวใจตีบ</li>
          <li>ผู้ที่ต้องการประเมินสุขภาพหัวใจเชิงลึก เพื่อวางแผนการดูแลและป้องกันหลอดเลือดหัวใจตีบ</li>
          <li>คนไม่มีอาการ แต่ต้องการรู้ความเสี่ยงต่อโรคหลอดเลือดหัวใจตีบล่วงหน้า</li>
        </ul>
      </div>
      <p style="font-size:13px;color:#6b7280">หมายเหตุ: ราคาและเงื่อนไขโปรแกรมตรวจอาจเปลี่ยนแปลงได้ กรุณายืนยันข้อมูลล่าสุดกับฝ่ายการตลาดหรือศูนย์หัวใจของโรงพยาบาลก่อนให้ข้อมูลแก่ผู้รับบริการทุกครั้ง</p>

      <h4>13. สรุปประเด็นสำคัญ</h4>
      <div style="background:#eff6ff;border-radius:10px;padding:14px">
        <ol style="margin:0;padding-left:20px;line-height:1.9">
          <li>CAC score วัด<strong>ปริมาณหินปูน</strong>ในหลอดเลือดหัวใจด้วย CT ที่<strong>ไม่ต้องฉีดสารทึบรังสี</strong></li>
          <li>คะแนน Agatston = พื้นที่รอยโรค &times; ค่าถ่วงน้ำหนักความหนาแน่น โดยนับที่ตั้งแต่ <strong>130 HU</strong> ขึ้นไป</li>
          <li>ช่วงคะแนน: <strong>0</strong> ไม่พบ | <strong>1-10</strong> น้อยมาก | <strong>11-100</strong> น้อย | <strong>101-400</strong> ปานกลาง | <strong>&gt;400</strong> มาก</li>
          <li>ค่า <strong>percentile ตั้งแต่ 75 ขึ้นไป</strong> ถือว่าสูงผิดปกติสำหรับอายุและเพศนั้น</li>
          <li>ใช้ในผู้<strong>ไม่มีอาการ</strong> เพื่อประเมินความเสี่ยง โดยแพทย์เป็นผู้นำผลไปวางแผนการรักษา ส่วนพยาบาลรับผิดชอบการให้ความรู้ การประสานส่งต่อ และการติดตาม</li>
          <li><strong>คะแนน 0 ไม่ได้แปลว่าปลอดภัยเสมอไป</strong> และคะแนนสูงก็ไม่ได้แปลว่าตีบมาก</li>
          <li>ไม่ใช้ในผู้ที่มีอาการเฉียบพลัน ผู้ที่เป็นโรคหัวใจอยู่แล้ว หรือสตรีตั้งครรภ์</li>
          <li>บทบาทพยาบาลครอบคลุมตั้งแต่คัดกรอง เตรียมผู้ป่วย ดูแลขณะตรวจ จนถึงให้คำแนะนำหลังทราบผล — แต่<strong>การตัดสินใจเรื่องยา การวินิจฉัย และการสั่งตรวจเพิ่มเติม เป็นบทบาทของแพทย์ผู้รักษาเท่านั้น</strong></li>
        </ol>
      </div>

      <p style="color:#6b7280;font-size:13px;margin-top:14px">เนื้อหานี้จัดทำเพื่อการอบรมบุคลากรภายในเท่านั้น ไม่ใช่แนวทางเวชปฏิบัติฉบับทางการ การตัดสินใจทางคลินิกทุกกรณีให้ยึดตามคำสั่งแพทย์ผู้รักษาและแนวทางเวชปฏิบัติฉบับล่าสุดที่โรงพยาบาลรับรอง</p>
    `,
    quiz: [
      { q: 'การตรวจ Coronary Calcium Score ใช้เครื่องมือชนิดใดเป็นหลัก',
        options: ['เครื่องอัลตราซาวด์หัวใจ (Echocardiography)', 'เครื่องเอกซเรย์คอมพิวเตอร์ (CT) แบบไม่ฉีดสารทึบรังสี ร่วมกับการจับสัญญาณคลื่นไฟฟ้าหัวใจ', 'เครื่องตรวจคลื่นไฟฟ้าหัวใจ 12 lead', 'เครื่องเอกซเรย์ทรวงอกธรรมดา'], answer: 1 },

      { q: 'ข้อใดถูกต้องเกี่ยวกับการใช้สารทึบรังสีในการตรวจ CAC score',
        options: ['ต้องฉีดสารทึบรังสีทุกราย จึงต้องเจาะเลือดดูค่าไตก่อน', 'ต้องให้ดื่มสารทึบรังสีก่อนตรวจ 2 ชั่วโมง', 'ต้องฉีดสารทึบรังสีเฉพาะในผู้ที่อายุมากกว่า 60 ปี', 'ไม่ต้องฉีดสารทึบรังสี จึงไม่ต้องกังวลเรื่องแพ้สารทึบรังสีหรือผลต่อไต'], answer: 3 },

      { q: 'คะแนน Agatston คำนวณจากอะไร',
        options: ['ร้อยละของการตีบของหลอดเลือดคูณด้วยจำนวนเส้นที่ตีบ', 'พื้นที่ของรอยโรคหินปูน คูณด้วยค่าถ่วงน้ำหนักตามความหนาแน่นสูงสุดของรอยโรคนั้น', 'ความยาวของหลอดเลือดที่มีหินปูนหารด้วยความยาวทั้งหมด', 'ระดับแคลเซียมในเลือดคูณด้วยอายุของผู้รับบริการ'], answer: 1 },

      { q: 'ค่าความหนาแน่นขั้นต่ำที่จะถูกนับว่าเป็นหินปูนในการคิดคะแนน Agatston คือเท่าใด',
        options: ['ตั้งแต่ 50 HU ขึ้นไป', 'ตั้งแต่ 100 HU ขึ้นไป', 'ตั้งแต่ 130 HU ขึ้นไป', 'ตั้งแต่ 400 HU ขึ้นไป'], answer: 2 },

      { q: 'รอยโรคที่มีพื้นที่ 5 ตารางมิลลิเมตร และมีความหนาแน่นสูงสุด 250 HU (ค่าถ่วงน้ำหนัก = 2) จะได้คะแนนเท่าใด',
        options: ['5 AU', '10 AU', '15 AU', '20 AU'], answer: 1 },

      { q: 'หลอดเลือดโคโรนารีหลักที่นำมารวมคิดคะแนน CAC มีกี่เส้น อะไรบ้าง',
        options: ['2 เส้น คือ LAD และ RCA', '3 เส้น คือ LAD, LCx และ RCA', '4 เส้น คือ LM, LAD, LCx และ RCA', '5 เส้น รวมหลอดเลือดแดงใหญ่เอออร์ตาด้วย'], answer: 2 },

      { q: 'คะแนน CAC เท่ากับ 0 มีความหมายอย่างไร',
        options: ['ไม่พบหินปูนในหลอดเลือดหัวใจ ความเสี่ยงต่ำมาก แต่ยังไม่ได้รับประกันว่าไม่มีคราบไขมันชนิดอ่อน', 'รับประกันได้ว่าจะไม่เกิดโรคหัวใจตลอดชีวิต', 'แปลว่าเครื่องตรวจทำงานผิดพลาด ต้องตรวจซ้ำ', 'แปลว่าหลอดเลือดตีบน้อยกว่าร้อยละ 10'], answer: 0 },

      { q: 'คะแนน CAC ในช่วงใดจัดว่ามีปริมาณหินปูน "ปานกลาง"',
        options: ['1 - 10', '11 - 100', '101 - 400', 'มากกว่า 400'], answer: 2 },

      { q: 'คะแนน CAC เท่าใดจัดว่ามีปริมาณหินปูนมากและความเสี่ยงสูง',
        options: ['มากกว่า 100', 'มากกว่า 200', 'มากกว่า 300', 'มากกว่า 400'], answer: 3 },

      { q: 'เหตุใดจึงต้องรายงานค่า percentile ควบคู่กับคะแนนดิบ',
        options: ['เพราะเครื่อง CT แต่ละยี่ห้อให้คะแนนไม่เท่ากัน', 'เพราะกฎหมายกำหนดให้ต้องรายงานเป็นร้อยละ', 'เพราะใช้คำนวณค่าใช้จ่ายในการตรวจ', 'เพราะปริมาณหินปูนเพิ่มขึ้นตามอายุตามธรรมชาติ จึงต้องเทียบกับคนอายุและเพศเดียวกันจึงจะตีความได้ถูกต้อง'], answer: 3 },

      { q: 'ค่า percentile เท่าใดขึ้นไป ถือว่าคะแนนสูงผิดปกติสำหรับอายุและเพศนั้น',
        options: ['percentile ที่ 25 ขึ้นไป', 'percentile ที่ 50 ขึ้นไป', 'percentile ที่ 75 ขึ้นไป', 'percentile ที่ 95 ขึ้นไป'], answer: 2 },

      { q: 'ผู้รับบริการรายใด "ไม่เหมาะ" ที่จะส่งตรวจ CAC score',
        options: ['ชายอายุ 48 ปี ไม่มีอาการ มีพ่อเสียชีวิตด้วยโรคหัวใจตอนอายุ 50 ปี', 'หญิงอายุ 55 ปี ไม่มีอาการ เป็นความดันโลหิตสูงและไขมันในเลือดสูง', 'ชายอายุ 60 ปี กำลังเจ็บแน่นหน้าอกรุนแรงมา 30 นาที เหงื่อแตก', 'ชายอายุ 45 ปี ไม่มีอาการ สูบบุหรี่ ต้องการทราบความเสี่ยงล่วงหน้า'], answer: 2 },

      { q: 'เหตุใดจึงไม่แนะนำให้ตรวจ CAC score ในผู้ที่เคยใส่ขดลวดหรือเคยผ่าตัดทำทางเบี่ยงหลอดเลือดหัวใจมาแล้ว',
        options: ['เพราะการตรวจจะทำให้ขดลวดเคลื่อนที่', 'เพราะเครื่อง CT ไม่สามารถถ่ายภาพผู้ป่วยที่มีโลหะในร่างกายได้เลย', 'เพราะรังสีจะทำให้ขดลวดเสื่อมสภาพเร็วขึ้น', 'เพราะผู้ป่วยกลุ่มนี้ทราบอยู่แล้วว่าเป็นโรคและต้องได้รับการรักษาเต็มรูปแบบ คะแนนจึงไม่เพิ่มข้อมูลในการตัดสินใจ'], answer: 3 },

      { q: 'CAC score มีประโยชน์มากที่สุดในผู้รับบริการกลุ่มใด',
        options: ['ผู้ที่มีอาการเจ็บหน้าอกเฉียบพลัน', 'ผู้ไม่มีอาการ ที่มีปัจจัยเสี่ยงและประเมินความเสี่ยงเบื้องต้นแล้วอยู่ในระดับก้ำกึ่งหรือปานกลาง', 'ผู้ที่เป็นโรคหลอดเลือดหัวใจตีบและกำลังรักษาอยู่', 'สตรีตั้งครรภ์ที่มีความดันโลหิตสูง'], answer: 1 },

      { q: 'ผู้รับบริการได้คะแนน CAC เท่ากับ 0 แต่เป็นเบาหวานและสูบบุหรี่ พยาบาลควรให้คำแนะนำอย่างไร',
        options: ['บอกว่าปลอดภัยแล้ว สามารถหยุดยาที่รับประทานอยู่ได้', 'บอกว่าไม่ต้องมาตรวจติดตามอีกเลย', 'อธิบายว่าคะแนน 0 เป็นสัญญาณที่ดี แต่ยังต้องดูแลตามแผนการรักษาเดิม เน้นการเลิกบุหรี่และควบคุมเบาหวาน หากต้องการปรับยาให้ปรึกษาแพทย์ผู้รักษา', 'แนะนำให้ตรวจ CAC ซ้ำทุก 3 เดือนเพื่อความมั่นใจ'], answer: 2 },

      { q: 'ข้อใดคือข้อจำกัดสำคัญของการตรวจ CAC score',
        options: ['ตรวจไม่พบคราบไขมันชนิดอ่อนที่ยังไม่เกิดหินปูน และบอกระดับการตีบเป็นเปอร์เซ็นต์ไม่ได้', 'ใช้เวลาตรวจนานกว่า 3 ชั่วโมง', 'ต้องนอนโรงพยาบาลอย่างน้อย 1 คืน', 'มีความเสี่ยงเลือดออกบริเวณที่สอดสายสวน'], answer: 0 },

      { q: 'ผู้รับบริการถามพยาบาลว่า "ได้คะแนนเท่านี้ ต้องกินยาลดไขมันไหม ควรกินตัวไหนดี" พยาบาลควรปฏิบัติอย่างไร',
        options: ['ค้นแนวทางเวชปฏิบัติแล้วแนะนำชนิดและขนาดยาให้ผู้รับบริการทันที', 'บอกให้ไปซื้อยาลดไขมันที่ร้านขายยาใกล้บ้านได้เลย', 'ตอบว่าไม่ทราบ แล้วยุติการสนทนา', 'อธิบายความหมายของคะแนนในภาพรวมและให้ความรู้เรื่องการปรับพฤติกรรม จากนั้นประสานนัดให้พบแพทย์ผู้รักษาเป็นผู้พิจารณาเรื่องยา'], answer: 3 },

      { q: 'ในการเตรียมผู้รับบริการก่อนตรวจ CAC score ข้อใดถูกต้องที่สุด',
        options: ['ต้องงดน้ำงดอาหารอย่างน้อย 8 ชั่วโมงทุกราย', 'ต้องหยุดยาประจำทุกชนิดก่อนตรวจ 3 วัน', 'โดยทั่วไปไม่ต้องงดอาหาร ไม่ต้องหยุดยาประจำ แต่ควรถอดโลหะออกและฝึกกลั้นหายใจ', 'ต้องสวนปัสสาวะคาไว้ก่อนเข้าห้องตรวจ'], answer: 2 },

      { q: 'ข้อใดคือบทบาทของพยาบาลขณะผู้รับบริการเข้ารับการตรวจ',
        options: ['ฉีดสารทึบรังสีเข้าหลอดเลือดดำและเฝ้าระวังการแพ้', 'ให้ยาระงับความรู้สึกทางหลอดเลือดดำก่อนสแกน', 'เดินสายพานร่วมกับผู้รับบริการเพื่อกระตุ้นหัวใจ', 'ติดอิเล็กโทรด ECG ให้แนบสนิท จัดท่านอนหงายยกแขนเหนือศีรษะ อธิบายคำสั่งกลั้นหายใจ และเฝ้าสังเกตอาการ'], answer: 3 },

      { q: 'ผู้รับบริการถามว่า "คะแนน 250 แปลว่าหลอดเลือดตีบ 250 หรือเปล่า" พยาบาลควรตอบอย่างไร',
        options: ['ใช่ แปลว่าตีบมากถึง 250 จุด ต้องผ่าตัดทันที', 'ใช่ แปลว่าตีบประมาณร้อยละ 25', 'ไม่ใช่ คะแนนบอกปริมาณหินปูนสะสมซึ่งสะท้อนภาระโรคหลอดเลือดแดงแข็ง ไม่ได้บอกร้อยละการตีบ หากต้องการทราบต้องตรวจเพิ่มเติม', 'ไม่ใช่ คะแนนบอกจำนวนเส้นเลือดที่ตันสนิท'], answer: 2 },
    ]
  },


  {
    id: 'c4',
    title: 'การใช้เครื่องมือ 2Q / 9Q / 8Q เพื่อคัดกรองสุขภาพจิตเบื้องต้น',
    desc: 'แนวทางการใช้แบบคัดกรองภาวะซึมเศร้าและความเสี่ยงฆ่าตัวตายตามมาตรฐานกรมสุขภาพจิต สำหรับบุคลากร)',
    category: 'Job Training',
    publishAt: '2026-08-22 22:27',
            reference: [
      'กรมสุขภาพจิต. (ม.ป.ป.-ก). 2Q 9Q 8Q [เอกสารดาวน์โหลด PDF]. สืบค้นจาก https://dmh.go.th/test/download/files/2Q%209Q%208Q%20(1).pdf',
      'กรมสุขภาพจิต. (ม.ป.ป.-ข). หน้าดาวน์โหลดแบบทดสอบ. สืบค้นจาก https://dmh.go.th/test/download/view.asp?id=22',
      'กรมสุขภาพจิต. (ม.ป.ป.-ค). ชุดข้อมูลเปิดภาครัฐ: แบบประเมิน 8Q [ชุดข้อมูล]. สืบค้นจาก https://catalog.dmh.go.th/dataset/testrisk',
      'ศูนย์สุขภาพจิตที่ 11 กรมสุขภาพจิต. (ม.ป.ป.). แบบประเมินซึมเศร้าและฆ่าตัวตาย. สืบค้นจาก https://www.mhc11.go.th/tester/4983/',
      'โรงพยาบาลจิตเวชขอนแก่นราชนครินทร์. (ม.ป.ป.). แบบประเมินความเสี่ยงต่อการฆ่าตัวตาย (8Q). สืบค้นจาก https://www.krph.go.th/mh_test/8q/index.php',
      'มหาวิทยาลัยราชภัฏวไลยอลงกรณ์ ในพระบรมราชูปถัมภ์. (ม.ป.ป.). แบบประเมินการฆ่าตัวตาย (8Q) [เอกสาร PDF]. สืบค้นจาก https://edu.vru.ac.th/km2/knowledge/03_8Q.pdf',
      'ระบบบัญชีข้อมูลภาครัฐ (GD Catalog). (ม.ป.ป.). เกณฑ์การประเมิน 2Q/9Q [ชุดข้อมูล]. สืบค้นจาก https://gdcatalog.go.th/dataset/gdpublish-testdepress/resource/451c753f-32f7-4262-8773-0e67589e00a6',
      'vjlh.go.th. (ม.ป.ป.). แบบคัดกรอง/ประเมินโรคซึมเศร้าและการฆ่าตัวตาย (2Q 9Q 8Q) [เอกสาร PDF]. สืบค้นจาก https://vjlh.go.th/booking/upload_file2/2450661385f86a43f9e92d.pdf',
      'acc-pharm.com. (ม.ป.ป.). แบบคัดกรอง/แบบประเมิน [เอกสาร PDF]. สืบค้นจาก https://www.acc-pharm.com/documents/Document_12.pdf'
    ],
    type: 'article',
    content: `
      <p>2Q, 9Q และ 8Q เป็นชุดเครื่องมือคัดกรองสุขภาพจิตเบื้องต้นที่พัฒนาและเผยแพร่โดย<strong>กรมสุขภาพจิต กระทรวงสาธารณสุข</strong> ใช้กันแพร่หลายในสถานพยาบาลและหน่วยงานต่าง ๆ ของไทย เพื่อคัดกรองความเสี่ยงภาวะซึมเศร้าและความเสี่ยงฆ่าตัวตายในเบื้องต้น <strong>ก่อนส่งต่อผู้เชี่ยวชาญ</strong> ไม่ใช่เครื่องมือวินิจฉัยโรคที่แน่นอน</p>

      <h4>⚠️ ข้อควรระวังสำคัญก่อนเริ่มบทเรียน</h4>
      <p>เครื่องมือนี้ต้องใช้โดย<strong>บุคลากรที่ผ่านการอบรมและได้รับมอบหมายเท่านั้น</strong> (เช่น พยาบาล หรือนักจิตวิทยาประจำองค์กร) ผลการประเมินเป็นเพียงการคัดกรองเบื้องต้น ไม่ใช่การวินิจฉัย และทุกกรณีที่พบความเสี่ยงต้องส่งต่อบุคลากรทางการแพทย์/จิตแพทย์ทันที ห้ามใช้เครื่องมือนี้เพื่อประเมิน "วินิจฉัย" ตนเองหรือผู้อื่นแทนการพบแพทย์</p>

      <h4>1. แบบคัดกรองโรคซึมเศร้า 2 คำถาม (2Q)</h4>
      <p>เป็นขั้นตอนแรกสุด ใช้ 2 คำถามถามถึงช่วง 2 สัปดาห์ที่ผ่านมา (รวมวันนี้):</p>
      <p>(1) รู้สึกหดหู่ เศร้า หรือท้อแท้สิ้นหวังหรือไม่ &nbsp; (2) รู้สึกเบื่อ ทำอะไรก็ไม่เพลิดเพลินหรือไม่</p>
      <p>การแปลผล: ถ้า "ไม่มี" ทั้ง 2 ข้อ ถือว่าปกติ ไม่ต้องประเมินต่อ แต่ถ้ามีข้อใดข้อหนึ่งหรือทั้ง 2 ข้อเป็น "มี" ถือว่าเป็นผู้มีความเสี่ยง ต้องประเมินต่อด้วยแบบ 9Q</p>

      <h4>2. แบบประเมินโรคซึมเศร้าด้วย 9 คำถาม (9Q)</h4>
      <p>ใช้เมื่อผล 2Q พบความเสี่ยง มี 9 ข้อคำถามเกี่ยวกับอาการในช่วง 2 สัปดาห์ที่ผ่านมา (เช่น เบื่อ ไม่สนใจสิ่งรอบตัว, หดหู่ซึมเศร้า, นอนไม่หลับ/หลับมากไป, เหนื่อยง่ายไม่มีแรง, เบื่ออาหาร/กินมากไป, รู้สึกตนเองล้มเหลว, สมาธิไม่ดี, พูดช้าทำช้าหรือกระสับกระส่าย, คิดทำร้ายตนเอง)</p>
      <p>แต่ละข้อให้คะแนน 0-3 ตามความถี่ที่เกิดอาการ (0 = ไม่มีเลย, 1 = เป็นบางวัน 1-7 วัน, 2 = เป็นบ่อยกว่า 7 วัน, 3 = เป็นทุกวัน) รวมคะแนนทั้งหมดได้ 0-27 คะแนน แปลผลระดับความรุนแรงได้ดังนี้:</p>
      <p>คะแนนน้อยกว่า 7 = ไม่มีอาการ/ระดับน้อยมาก &nbsp;|&nbsp; 7-12 = ระดับน้อย &nbsp;|&nbsp; 13-18 = ระดับปานกลาง &nbsp;|&nbsp; ตั้งแต่ 19 ขึ้นไป = ระดับรุนแรง</p>
      <p><strong>สำคัญ:</strong> หากคะแนนรวม 9Q ตั้งแต่ 7 คะแนนขึ้นไป ต้องประเมินความเสี่ยงฆ่าตัวตายต่อด้วยแบบ 8Q ทันที</p>

      <h4>3. แบบประเมินการฆ่าตัวตาย 8 คำถาม (8Q)</h4>
      <p>ใช้ประเมินความเสี่ยงต่อการฆ่าตัวตายในช่วง 1 เดือนที่ผ่านมา มี 8 ข้อคำถาม แต่ละข้อมีน้ำหนักคะแนนไม่เท่ากัน (0, 1, 2, 4, 6, 8, 9, 10 แล้วแต่ข้อ) รวมคะแนนแล้วแปลผลได้ดังนี้:</p>
      <p>0 คะแนน = ไม่มีแนวโน้มเสี่ยง &nbsp;|&nbsp; 1-8 คะแนน = ระดับน้อย &nbsp;|&nbsp; 9-16 คะแนน = ระดับปานกลาง &nbsp;|&nbsp; ตั้งแต่ 17 คะแนนขึ้นไป = ระดับรุนแรง</p>
      <p>หากพบว่าอยู่ในระดับปานกลางขึ้นไป (โดยเฉพาะระดับรุนแรง) ต้อง<strong>ส่งต่อโรงพยาบาลที่มีจิตแพทย์โดยด่วน</strong> ไม่ปล่อยให้รอ และไม่ควรปล่อยให้ผู้มีความเสี่ยงอยู่ตามลำพัง</p>

      <h4>4. ขั้นตอนการใช้เครื่องมือทั้งสามต่อเนื่องกัน</h4>
      <p>เริ่มจาก 2Q เสมอ → ถ้าผลบวก (มีความเสี่ยง) ให้ประเมินต่อด้วย 9Q → ถ้าคะแนน 9Q ตั้งแต่ 7 ขึ้นไป ให้ประเมินต่อด้วย 8Q → นำผลทั้งหมดไปประกอบการดูแล ให้คำปรึกษาเบื้องต้น หรือส่งต่อผู้เชี่ยวชาญตามความเหมาะสมของระดับความเสี่ยง</p>

      <h4>5. หากพบพนักงานมีความเสี่ยง ควรทำอย่างไร</h4>
      <p>รักษาความลับของข้อมูลอย่างเคร่งครัด พูดคุยด้วยความเข้าใจและไม่ตัดสิน ไม่ปล่อยให้ผู้มีความเสี่ยงสูงอยู่คนเดียว และประสานส่งต่อหน่วยงานหรือบุคลากรทางการแพทย์ที่เหมาะสมทันที หากเป็นเหตุฉุกเฉินสามารถโทรสายด่วนสุขภาพจิต <strong>1323</strong> ได้ตลอด 24 ชั่วโมง</p>
    `,
    quiz: [
      { q: 'แบบคัดกรอง 2Q ใช้เพื่ออะไร?', options: ['วินิจฉัยโรคซึมเศร้าอย่างแน่ชัด', 'คัดกรองความเสี่ยงภาวะซึมเศร้าเบื้องต้นด้วย 2 คำถาม', 'ประเมินความเสี่ยงฆ่าตัวตายโดยตรง', 'ใช้แทนการพบจิตแพทย์'], answer: 1 },
      { q: 'ถ้าผลประเมิน 2Q พบว่ามีข้อใดข้อหนึ่งเป็น "มี" ควรทำอย่างไรต่อ?', options: ['สรุปว่าเป็นโรคซึมเศร้าได้ทันที', 'ไม่ต้องทำอะไรต่อ', 'ประเมินต่อด้วยแบบ 9Q', 'ส่งโรงพยาบาลจิตเวชทันทีโดยไม่ต้องประเมินต่อ'], answer: 2 },
      { q: 'คะแนนรวมของ 9Q ช่วงใดจัดเป็นระดับ "ปานกลาง"?', options: ['น้อยกว่า 7', '7-12', '13-18', 'ตั้งแต่ 19 ขึ้นไป'], answer: 2 },
      { q: 'เมื่อคะแนนรวม 9Q ตั้งแต่เท่าไหร่ ควรประเมินความเสี่ยงฆ่าตัวตายต่อด้วย 8Q?', options: ['ตั้งแต่ 4 ขึ้นไป', 'ตั้งแต่ 7 ขึ้นไป', 'ตั้งแต่ 13 ขึ้นไป', 'ตั้งแต่ 19 ขึ้นไป'], answer: 1 },
      { q: 'คะแนนรวมของ 8Q ระดับใดที่ต้องส่งต่อโรงพยาบาลที่มีจิตแพทย์อย่างเร่งด่วน?', options: ['0 คะแนน', '1-8 คะแนน', '9-16 คะแนน', 'ตั้งแต่ 17 คะแนนขึ้นไป'], answer: 3 },
      { q: 'ใครควรเป็นผู้ใช้เครื่องมือ 2Q/9Q/8Q ในการประเมินพนักงาน?', options: ['พนักงานทั่วไปที่ไม่ผ่านการอบรมสามารถใช้ได้ทันที', 'บุคลากรที่ผ่านการอบรมและได้รับมอบหมาย เช่น HR/พยาบาล/นักจิตวิทยาประจำองค์กร', 'ใครก็ได้ที่อยากช่วยเพื่อนร่วมงาน', 'เฉพาะผู้บริหารระดับสูงเท่านั้น'], answer: 1 },
      { q: 'คำถามใน 2Q ถามถึงความรู้สึกในช่วงเวลาใด?', options: ['1 สัปดาห์ที่ผ่านมา', '2 สัปดาห์ที่ผ่านมา (รวมวันนี้)', '1 เดือนที่ผ่านมา', '3 เดือนที่ผ่านมา'], answer: 1 },
      { q: 'แบบประเมิน 8Q ถามถึงช่วงเวลาใด?', options: ['2 สัปดาห์ที่ผ่านมาเหมือนกับ 9Q', '1 เดือนที่ผ่านมา', '1 ปีที่ผ่านมา', 'ไม่ระบุช่วงเวลา'], answer: 1 },
      { q: 'ในแบบประเมิน 9Q การให้คะแนน "2" ในแต่ละข้อ หมายถึงความถี่แบบใด?', options: ['ไม่มีเลย', 'เป็นบางวัน (1-7 วัน)', 'เป็นบ่อยกว่า 7 วัน', 'เป็นทุกวัน'], answer: 2 },
      { q: 'คะแนนรวมสูงสุดที่เป็นไปได้ของแบบประเมิน 9Q คือเท่าใด?', options: ['18 คะแนน', '24 คะแนน', '27 คะแนน', '30 คะแนน'], answer: 2 },
      { q: 'การให้คะแนนของแบบประเมิน 8Q มีลักษณะอย่างไร?', options: ['ทุกข้อให้คะแนนเท่ากันหมดที่ 0-3', 'แต่ละข้อมีน้ำหนักคะแนนไม่เท่ากัน (เช่น 0, 1, 2, 4, 6, 8, 9, 10)', 'ให้คะแนนเป็นเปอร์เซ็นต์', 'ไม่มีการให้คะแนน เป็นการสัมภาษณ์เชิงคุณภาพเท่านั้น'], answer: 1 },
      { q: 'คะแนนรวมของ 8Q เท่ากับ 0 หมายถึงข้อใด?', options: ['มีความเสี่ยงสูงสุด', 'ไม่มีแนวโน้มเสี่ยงฆ่าตัวตาย', 'ต้องส่งต่อจิตแพทย์ทันที', 'ประเมินผิดพลาด ต้องทำใหม่'], answer: 1 },
      { q: 'ลำดับขั้นตอนการใช้เครื่องมือทั้งสามที่ถูกต้องคือข้อใด?', options: ['9Q → 2Q → 8Q', '8Q → 9Q → 2Q', '2Q → 9Q → 8Q', 'ใช้พร้อมกันทั้งหมดโดยไม่มีลำดับ'], answer: 2 },
      { q: 'ข้อใด "ไม่ใช่" แนวทางปฏิบัติที่ถูกต้องเมื่อพบพนักงานมีความเสี่ยงสูง?', options: ['รักษาความลับของข้อมูลอย่างเคร่งครัด', 'พูดคุยด้วยความเข้าใจและไม่ตัดสิน', 'เผยแพร่ผลการประเมินให้เพื่อนร่วมงานรับทราบเพื่อช่วยกันสอดส่อง', 'ไม่ปล่อยให้ผู้มีความเสี่ยงสูงอยู่ตามลำพัง'], answer: 2 },
      { q: 'สายด่วนสุขภาพจิตที่ให้บริการตลอด 24 ชั่วโมงคือหมายเลขใด?', options: ['1669', '1323', '1111', '1300'], answer: 1 },
    ]
  },
  {
  id: 'c5',
  title: 'การเขียนใบรายงาน รง.506 (บัตรรายงานผู้ป่วยเพื่อเฝ้าระวังทางระบาดวิทยา) — ฉบับพยาบาลวิชาชีพ',
  desc: 'เนื้อหาเชิงลึกเรื่องนิยามผู้ป่วย บทบาทพยาบาลในการเฝ้าระวังโรค การประสานทีมระบาดวิทยา/SRRT พร้อมกรณีศึกษาฝึกกรอกใบ รง.506 จริง สำหรับพยาบาลวิชาชีพ',
  category: 'Job Training',
  type: 'article',
  content: `
    <p>บัตรรายงานผู้ป่วย แบบ <strong>รง.506</strong> เป็นเครื่องมือหลักของระบบเฝ้าระวังทางระบาดวิทยาของกระทรวงสาธารณสุข ใช้บันทึกข้อมูลผู้ป่วยที่เข้าเกณฑ์ "โรคที่ต้องเฝ้าระวังทางระบาดวิทยา" เพื่อส่งต่อข้อมูลจากหน่วยบริการสู่ส่วนกลาง พยาบาลวิชาชีพซึ่งเป็นด่านหน้าในการซักประวัติและดูแลผู้ป่วย มีบทบาทสำคัญทั้งในการตรวจจับผู้ป่วย บันทึกข้อมูลให้ครบถ้วนถูกต้องทันเวลา และประสานงานกับทีมระบาดวิทยา/ทีมเฝ้าระวังสอบสวนเคลื่อนที่เร็ว (SRRT)</p>
 
    <h4>แผนผังสายการรายงาน (จากหน่วยบริการสู่ส่วนกลาง)</h4>
    <svg viewBox="0 0 760 120" style="width:100%;max-width:760px;height:auto;font-family:inherit" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrow506" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L8,3 L0,6 Z" fill="#2563eb"/>
        </marker>
      </defs>
      <g font-size="13" fill="#1f2937">
        <rect x="0"   y="40" width="130" height="40" rx="8" fill="#eff6ff" stroke="#2563eb"/>
        <text x="65"  y="65" text-anchor="middle">รพ. / รพ.สต.</text>
        <rect x="158" y="40" width="110" height="40" rx="8" fill="#eff6ff" stroke="#2563eb"/>
        <text x="213" y="65" text-anchor="middle">สสอ.</text>
        <rect x="296" y="40" width="110" height="40" rx="8" fill="#eff6ff" stroke="#2563eb"/>
        <text x="351" y="65" text-anchor="middle">สสจ.</text>
        <rect x="434" y="40" width="130" height="40" rx="8" fill="#eff6ff" stroke="#2563eb"/>
        <text x="499" y="65" text-anchor="middle">สคร. เขต</text>
        <rect x="592" y="30" width="168" height="60" rx="8" fill="#eff6ff" stroke="#2563eb"/>
        <text x="676" y="55" text-anchor="middle">กองระบาดวิทยา</text>
        <text x="676" y="72" text-anchor="middle">กรมควบคุมโรค</text>
        <line x1="130" y1="60" x2="155" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow506)"/>
        <line x1="268" y1="60" x2="293" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow506)"/>
        <line x1="406" y1="60" x2="431" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow506)"/>
        <line x1="564" y1="60" x2="589" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow506)"/>
      </g>
    </svg>
 
    <h4>1. นิยามผู้ป่วย (Case Definition) — ทักษะสำคัญก่อนกรอกรายงาน</h4>
    <p>ก่อนกรอกบัตร รง.506 พยาบาลควรเข้าใจว่าโรค/กลุ่มอาการที่เฝ้าระวังแต่ละโรคมักมีนิยามผู้ป่วยแบ่งระดับความน่าจะเป็น (นิยามที่ใช้จริงต้องยึดตามประกาศฉบับล่าสุดของแต่ละโรค):</p>
    <ul>
      <li><strong>ผู้ป่วยสงสัย (Suspected case)</strong> — อาการ/ประวัติเข้าได้กับนิยามทางคลินิก แต่ยังไม่มีผลตรวจยืนยัน</li>
      <li><strong>ผู้ป่วยเข้าข่าย (Probable case)</strong> — อาการเข้าได้ ร่วมกับปัจจัยเสี่ยง/ประวัติระบาดวิทยาที่เชื่อมโยงชัดเจนขึ้น</li>
      <li><strong>ผู้ป่วยยืนยัน (Confirmed case)</strong> — มีผลตรวจทางห้องปฏิบัติการยืนยันตามมาตรฐาน</li>
    </ul>
    <p>พยาบาลควรบันทึกระดับการวินิจฉัยให้ตรงข้อเท็จจริง ณ เวลาที่รายงาน และแก้ไขบัตรทันทีเมื่อมีผลตรวจเพิ่มเติมหรือเปลี่ยนระดับการวินิจฉัย</p>
 
    <h4>2. ข้อมูล 3 มิติที่ต้องครบ: Person – Place – Time</h4>
    <svg viewBox="0 0 300 180" style="width:220px;height:auto;float:right;margin-left:16px" xmlns="http://www.w3.org/2000/svg">
      <polygon points="150,10 20,165 280,165" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="150" y="35" text-anchor="middle" font-size="14" fill="#1f2937">Time</text>
      <text x="55"  y="150" text-anchor="middle" font-size="14" fill="#1f2937">Person</text>
      <text x="245" y="150" text-anchor="middle" font-size="14" fill="#1f2937">Place</text>
    </svg>
    <ul>
      <li><strong>Person</strong>: เพศ อายุ อาชีพ — ใช้วิเคราะห์กลุ่มเสี่ยง</li>
      <li><strong>Place</strong>: ที่อยู่ปัจจุบันละเอียดถึงหมู่บ้าน/ชุมชน — ใช้ทำแผนที่การระบาด (spot map)</li>
      <li><strong>Time</strong>: วันเริ่มป่วย (onset) วันวินิจฉัย วันรายงาน — สะท้อนความทันเวลา (timeliness) ของระบบเฝ้าระวัง</li>
    </ul>
    <div style="clear:both"></div>
 
    <h4>3. บทบาทพยาบาลในกระบวนการเฝ้าระวัง</h4>
    <p><strong>3.1 การซักประวัติให้ครบสำหรับกรอกรายงาน:</strong> วันเริ่มมีอาการแยกจากวันมาโรงพยาบาลให้ชัดเจน, ประวัติการเดินทาง/สัมผัสผู้ป่วยหรือสัตว์, ประวัติวัคซีน, ที่อยู่ปัจจุบันและสถานที่ที่อาจสัมผัสโรค, บุคคลใกล้ชิดที่มีอาการคล้ายกัน (เบาะแสกลุ่มก้อน)</p>
    <p><strong>3.2 การประสานงานกับทีมระบาดวิทยา/SRRT:</strong> แจ้งโรคที่ต้องรายงานทันที หรือพบผู้ป่วยลักษณะกลุ่มก้อน ให้ทีมทราบโดยไม่ชักช้าควบคู่กับกรอกบัตร รง.506 ให้ข้อมูลสนับสนุนการสอบสวนโรค และร่วมติดตามผู้สัมผัสใกล้ชิด</p>
    <p><strong>3.3 คุณภาพและความถูกต้องของข้อมูล:</strong> ตรวจทานความครบถ้วนก่อนส่งต่อ ใช้รหัสโรคตามมาตรฐาน ICD-10 ให้ตรงกับการวินิจฉัย และรายงานแก้ไขทันทีเมื่อพบข้อมูลคลาดเคลื่อนหรือมีการเปลี่ยนแปลงผลการรักษา</p>
 
    <h4>4. การรักษาความลับและข้อมูลส่วนบุคคล</h4>
    <p>ข้อมูลในบัตร รง.506 เป็นข้อมูลสุขภาพซึ่งถือเป็น <strong>ข้อมูลส่วนบุคคลที่มีความอ่อนไหว (sensitive personal data)</strong> ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พยาบาลต้องจัดเก็บ ส่งต่อ และเปิดเผยข้อมูลเฉพาะเท่าที่จำเป็นต่อการเฝ้าระวังควบคุมโรค ผ่านช่องทางและบุคคลที่ได้รับอนุญาตตามระเบียบของหน่วยงานเท่านั้น</p>
 
    <h4>5. ข้อผิดพลาดที่พบบ่อยและแนวทางป้องกัน</h4>
    <ul>
      <li>สับสนวันเริ่มป่วยกับวันมาโรงพยาบาล — แก้ไขโดยซักประวัติอาการแรกเริ่มให้ชัดเจนทุกครั้ง</li>
      <li>ใช้รหัส ICD-10 ไม่ตรง/ไม่ครบตำแหน่ง — ตรวจสอบรหัสกับแพทย์/เจ้าหน้าที่เวชระเบียนก่อนส่ง</li>
      <li>ที่อยู่ไม่ครบถ้วน ทำให้ทีมสอบสวนติดตามพื้นที่ไม่ได้ — ยืนยันที่อยู่ปัจจุบันจริงกับผู้ป่วย/ญาติ</li>
      <li>ไม่ปรับปรุงผลการรักษาเมื่อสถานการณ์เปลี่ยน — กำหนดผู้รับผิดชอบติดตามจนกว่าผู้ป่วยจะจำหน่าย</li>
      <li>รายงานล่าช้าในโรคที่ต้องรายงานทันที — มีผังแจ้งเตือนในหน่วยงานที่ชัดเจนและซักซ้อมเป็นระยะ</li>
    </ul>
 
    <h4>6. แบบฝึกหัดปฏิบัติ: กรณีศึกษาการระบาดกลุ่มก้อนในโรงเรียน</h4>
    <p style="background:#fef9c3;padding:10px;border-radius:8px"><strong>กรณีศึกษา:</strong> วันที่ 18 สิงหาคม 2569 รพ.สต. แห่งหนึ่งในจังหวัดขอนแก่น ได้รับแจ้งจากครูโรงเรียนประถมศึกษาว่ามีนักเรียนป่วยด้วยอาการไข้ ปวดศีรษะ อาเจียน และท้องเสีย ในช่วง 3 วันที่ผ่านมารวม 6 ราย ในห้องเรียนเดียวกัน พยาบาลซักประวัติผู้ป่วยรายแรก (Index case) เป็นเด็กหญิงอายุ 9 ปี เริ่มมีไข้และอาเจียนตั้งแต่วันที่ 15 สิงหาคม 2569 มาตรวจวันที่ 16 สิงหาคม 2569 พบว่ารับประทานอาหารกลางวันร่วมกับเพื่อนที่ป่วยรายอื่น ตรวจร่างกายไม่พบภาวะขาดน้ำรุนแรง แพทย์วินิจฉัยเบื้องต้นเป็น "โรคอาหารเป็นพิษ (Food poisoning)" ยังไม่มีผลตรวจยืนยันเชื้อก่อโรค ให้การรักษาแบบผู้ป่วยนอก ขณะนี้อาการดีขึ้น พักฟื้นที่บ้าน ยังไม่กลับโรงเรียน</p>
 
    <p><strong>คำถามวิเคราะห์สถานการณ์ (ลองตอบก่อนดูเฉลย):</strong></p>
    <ol>
      <li>ผู้ป่วยรายแรกควรจัดอยู่ในระดับนิยามผู้ป่วยใด เพราะเหตุใด</li>
      <li>สถานการณ์นี้เข้าข่าย "กลุ่มก้อน (cluster)" หรือไม่ ควรดำเนินการอย่างไรเพิ่มเติม</li>
      <li>ควรประสานงานกับหน่วยงานใดเพื่อสอบสวนแหล่งที่มาของการระบาด</li>
    </ol>
 
    <table style="width:100%;border-collapse:collapse;margin-top:10px" border="1" cellpadding="6">
      <tr style="background:#eff6ff"><th>หัวข้อข้อมูล</th><th>ลองกรอกคำตอบของท่านที่นี่ (กระดาษ/สมุดฝึก)</th></tr>
      <tr><td>ชื่อโรค/ระดับนิยามผู้ป่วย</td><td>&nbsp;</td></tr>
      <tr><td>เพศ / อายุผู้ป่วย</td><td>&nbsp;</td></tr>
      <tr><td>สถานที่ที่อาจสัมผัสโรค</td><td>&nbsp;</td></tr>
      <tr><td>วันเริ่มป่วย (onset date)</td><td>&nbsp;</td></tr>
      <tr><td>วันที่มาสถานพยาบาล/วินิจฉัย</td><td>&nbsp;</td></tr>
      <tr><td>ประเภทผู้ป่วย (OPD/IPD)</td><td>&nbsp;</td></tr>
      <tr><td>ผลการรักษา ณ วันที่รายงาน</td><td>&nbsp;</td></tr>
      <tr><td>ประเด็นกลุ่มก้อน/การประสานงานเพิ่มเติม</td><td>&nbsp;</td></tr>
    </table>
 
    <details style="margin-top:12px">
      <summary style="cursor:pointer;color:#2563eb;font-weight:600">ดูเฉลยแนวทาง (กดเพื่อเปิด)</summary>
      <ul>
        <li><strong>ระดับนิยามผู้ป่วย:</strong> ผู้ป่วยสงสัย (Suspected case) — มีอาการและประวัติเชื่อมโยงกับแหล่งอาหารร่วม แต่ยังไม่มีผลตรวจยืนยันเชื้อก่อโรค</li>
        <li><strong>กลุ่มก้อน:</strong> เข้าข่ายกลุ่มก้อน เนื่องจากพบผู้ป่วยหลายรายในเวลา/สถานที่ใกล้เคียงกัน อาการคล้ายกัน ควรรายงานทีมระบาดวิทยา/SRRT ทันที ไม่รอสรุปรายสัปดาห์ พร้อมกรอกบัตร รง.506 ของผู้ป่วยทุกราย</li>
        <li><strong>การประสานงาน:</strong> สสอ./สสจ., ทีม SRRT พื้นที่ และครู/ผู้บริหารโรงเรียน เพื่อสอบสวนแหล่งอาหารต้องสงสัย เก็บตัวอย่างส่งตรวจ และเฝ้าระวังผู้ป่วยรายใหม่</li>
        <li><strong>ตารางกรอกข้อมูล (Index case):</strong> โรค: อาหารเป็นพิษ (สงสัย) | เพศ/อายุ: หญิง 9 ปี | สถานที่: โรงเรียนประถมศึกษา (อาหารกลางวัน) | วันเริ่มป่วย: 15 ส.ค. 2569 | วันมาสถานพยาบาล: 16 ส.ค. 2569 | ประเภทผู้ป่วย: OPD | ผลการรักษา: อาการดีขึ้น พักฟื้นที่บ้าน (ติดตามต่อเนื่อง) | กลุ่มก้อน: แจ้ง SRRT/สสอ.-สสจ. ทันที</li>
      </ul>
      <p style="color:#6b7280;font-size:13px">หมายเหตุ: กรณีศึกษาสมมติเพื่อการฝึกฝนเท่านั้น สถานการณ์จริงให้ยึดข้อมูลจากเวชระเบียนผู้ป่วยจริงและแบบฟอร์ม รง.506 ฉบับทางการที่หน่วยงานของท่านใช้งาน</p>
    </details>
 
    <h4>แหล่งอ้างอิงทางการ (ควรตรวจสอบฉบับล่าสุดก่อนใช้งานจริงเสมอ)</h4>
    <ul>
      <li><a href="http://doe.moph.go.th/surdata/index.php" target="_blank" rel="noopener">ระบบเฝ้าระวังโรค 506 (สรุปสถานการณ์และเอกสารที่เกี่ยวข้อง)</a></li>
      <li><a href="https://ddc.moph.go.th/" target="_blank" rel="noopener">กองระบาดวิทยา กรมควบคุมโรค</a></li>
      <li><a href="https://ictmoph.github.io/jhos-docs/user-manual/506-epidemic-surveillance.html" target="_blank" rel="noopener">คู่มือระบบ 506 ในโปรแกรมโรงพยาบาล (ตัวอย่างขั้นตอนบันทึกในระบบ HIS)</a></li>
    </ul>
  `,
  quiz: [
    { q: '"ผู้ป่วยสงสัย (Suspected case)" หมายถึงข้อใด', options: ['ผู้ป่วยที่มีผลตรวจทางห้องปฏิบัติการยืนยันเชื้อก่อโรคแล้ว', 'ผู้ป่วยที่มีอาการ/ประวัติเข้าได้กับนิยามทางคลินิก แต่ยังไม่มีผลตรวจยืนยัน', 'ผู้ป่วยที่เสียชีวิตจากโรคดังกล่าว', 'ผู้ป่วยที่ปฏิเสธการรักษา'], answer: 1 },
    { q: 'ความแตกต่างสำคัญระหว่าง "ผู้ป่วยเข้าข่าย" กับ "ผู้ป่วยยืนยัน" คือข้อใด', options: ['ผู้ป่วยเข้าข่ายมีอาการรุนแรงกว่าผู้ป่วยยืนยันเสมอ', 'ผู้ป่วยเข้าข่ายเชื่อมโยงอาการ/ปัจจัยเสี่ยงชัดเจนแต่ยังไม่มีผลตรวจยืนยัน ต่างจากผู้ป่วยยืนยันที่มีผลตรวจแล้ว', 'ทั้งสองคำมีความหมายเหมือนกันทุกประการ', 'ผู้ป่วยเข้าข่ายคือผู้ป่วยที่เสียชีวิตแล้วเท่านั้น'], answer: 1 },
    { q: 'พบผู้ป่วยหลายรายในพื้นที่เดียวกัน อาการคล้ายกัน ในเวลาใกล้เคียงกัน ควรตีความอย่างไร', options: ['เป็นเรื่องปกติ ไม่ต้องดำเนินการเพิ่มเติม', 'อาจเข้าข่ายกลุ่มก้อน (cluster) ควรรายงานทีมระบาดวิทยา/SRRT ทันที', 'รอสรุปข้อมูลเป็นรายเดือนก่อนแจ้ง', 'ให้ผู้ป่วยแต่ละรายรายงานอาการเองต่อกรมควบคุมโรคโดยตรง'], answer: 1 },
    { q: 'ข้อมูลใดในบัตร รง.506 สำคัญที่สุดต่อการทำแผนที่การระบาด (spot map)', options: ['อาชีพของผู้ป่วย', 'ที่อยู่ปัจจุบันของผู้ป่วยอย่างละเอียด', 'เลขที่บัตรรายงาน', 'ชื่อผู้กรอกรายงาน'], answer: 1 },
    { q: 'ผู้ป่วยที่เคยรายงานว่า "กำลังรักษาอยู่" ต่อมาเสียชีวิต พยาบาลควรทำอย่างไร', options: ['ไม่ต้องดำเนินการใด ๆ เพราะรายงานไปแล้ว', 'รายงานแก้ไขข้อมูลผลการรักษาทันทีที่ทราบข้อมูลใหม่', 'รอแก้ไขในรอบสรุปประจำปี', 'แจ้งเฉพาะญาติผู้ป่วยโดยไม่ต้องปรับปรุงข้อมูลในระบบ'], answer: 1 },
    { q: 'เหตุใดพยาบาลจึงควรซักประวัติการเดินทาง/การสัมผัสผู้ป่วยหรือสัตว์เพิ่มเติมจากอาการทางคลินิก', options: ['เพื่อใช้ประกอบการเบิกค่ารักษาพยาบาล', 'เพื่อสนับสนุนการประเมินความเชื่อมโยงทางระบาดวิทยาและจัดระดับนิยามผู้ป่วย', 'เป็นข้อมูลที่ไม่จำเป็นสำหรับบัตร รง.506', 'เพื่อใช้เป็นหลักฐานฟ้องร้องผู้ป่วย'], answer: 1 },
    { q: 'ข้อมูลในบัตร รง.506 จัดเป็นข้อมูลประเภทใดตาม พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล', options: ['ข้อมูลทั่วไป เปิดเผยได้อย่างอิสระ', 'ข้อมูลส่วนบุคคลที่มีความอ่อนไหว ต้องจัดเก็บ/ส่งต่อเฉพาะเท่าที่จำเป็น', 'ไม่ถือเป็นข้อมูลส่วนบุคคล', 'ต้องเผยแพร่สู่สาธารณะทันที'], answer: 1 },
    { q: 'สาเหตุที่พบบ่อยที่สุดที่ทำให้รหัสโรคในบัตร รง.506 ไม่ถูกนำเข้าระบบสรุปผลระดับประเทศ', options: ['รหัสโรคไม่ตรง/ไม่ครบตามมาตรฐาน ICD-10', 'ผู้ป่วยไม่ยินยอมให้เก็บข้อมูล', 'บัตรรายงานมีสีไม่ตรงตามระเบียบ', 'สถานพยาบาลอยู่ไกลจากกรุงเทพฯ เกินไป'], answer: 0 },
    { q: 'ในกรณีศึกษาการระบาดในโรงเรียน นอกจากกรอกบัตรของผู้ป่วยแต่ละรายแล้ว ควรทำอะไรเพิ่มเติม', options: ['ไม่ต้องทำอะไรเพิ่มเติม รอโรงเรียนแจ้งเอง', 'ประสาน SRRT/สสอ.-สสจ. เพื่อสอบสวนแหล่งอาหารและเฝ้าระวังผู้ป่วยรายใหม่', 'สั่งปิดโรงเรียนด้วยตนเองทันที', 'แจ้งเฉพาะผู้ปกครองผู้ป่วยรายแรกเท่านั้น'], answer: 1 },
    { q: 'ข้อใดสะท้อนแนวคิด "ความทันเวลา (timeliness)" ของระบบเฝ้าระวังโรคได้ดีที่สุด', options: ['การกรอกข้อมูลให้สวยงามครบถ้วน', 'ระยะเวลาตั้งแต่ผู้ป่วยเริ่มมีอาการจนถึงการรายงานเข้าสู่ระบบยิ่งสั้น ยิ่งควบคุมโรคได้เร็ว', 'จำนวนหน้าของบัตรรายงานที่กรอก', 'จำนวนบุคลากรที่ร่วมกันกรอกบัตรหนึ่งใบ'], answer: 1 },
  ]
},


];

/* ================= Web app entry point ================= */

function doGet(e) {

  if (e && e.parameter && e.parameter.page === 'cpr') {
    return HtmlService.createHtmlOutputFromFile('cpr_trainer')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .setTitle('เครื่องฝึกตัดสินใจ CPR / ACLS');
  }
    if (e && e.parameter && e.parameter.page === 'ekg') {
    return HtmlService.createHtmlOutputFromFile('ekg_reading')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .setTitle('การอ่าน EKG');
  }
  if (e && e.parameter && e.parameter.page === 'ekgplace') {
    return HtmlService.createHtmlOutputFromFile('EkgPlacement')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .setTitle('ฝึกติดสาย EKG 12 Lead');
  }
  // ... โค้ดเดิมของ doGet ที่เหลือทั้งหมดอยู่ต่อจากนี้ ไม่ต้องแก้อะไร ...

  const page = (e && e.parameter && e.parameter.page) || '';

  if (page === 'shiftrequest') {

    return HtmlService.createTemplateFromFile('ShiftRequest').evaluate()

      .setTitle('ขอเวรหยุด')

      .setFaviconUrl('https://raw.githubusercontent.com/Kung54150/Med-LMS/main/1787417641825.png')

      .addMetaTag('viewport', 'width=device-width, initial-scale=1');

  }
  if (page === 'kpigame') {
    return HtmlService.createTemplateFromFile('KpiGame').evaluate()
      .setTitle('เกม KPI Challenge')
      .setFaviconUrl('https://raw.githubusercontent.com/Kung54150/Med-LMS/main/1787417641825.png')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }

  if (page === 'adminshift') {

    return HtmlService.createTemplateFromFile('AdminShift').evaluate()

      .setTitle('ตั้งค่าเวรหยุด')

      .setFaviconUrl('https://raw.githubusercontent.com/Kung54150/Med-LMS/main/1787417641825.png')

      .addMetaTag('viewport', 'width=device-width, initial-scale=1');

  }

  const view = (e && e.parameter && e.parameter.view) || '';
  const tpl = HtmlService.createTemplateFromFile('index');
  tpl.VIEW = view;
  return tpl.evaluate()
    .setTitle('Med-LMS')
    .setFaviconUrl('https://raw.githubusercontent.com/Kung54150/Med-LMS/main/1787417641825.png')
    .addMetaTag('viewport', view === 'mobile' ? 'width=device-width, initial-scale=1' : 'width=1200');
}


function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/* ================= Sheet helpers ================= */
function ss_() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function getSheet_(name) {
  const sh = ss_().getSheetByName(name);
  if (!sh) throw new Error('ไม่พบชีต "' + name + '" กรุณาตรวจสอบตาม SETUP_GUIDE.md');
  return sh;
}

/* ================= ผู้ใช้งานปัจจุบัน ================= */
function getCurrentUser() {
  const email = Session.getActiveUser().getEmail();
  if (!email) {
    return { ok: false, message: 'ไม่พบอีเมลผู้ใช้งาน กรุณาเข้าสู่ระบบด้วยบัญชี Google ของบริษัทก่อน' };
  }
  const sh = getSheet_(SHEET_USERS);
  const data = sh.getDataRange().getValues();
  const headers = data[0];
  const idxEmail = headers.indexOf('Email');
  const idxName = headers.indexOf('Name');
  const idxDept = headers.indexOf('Department');
  const idxRole = headers.indexOf('Role');
 

  for (let i = 1; i < data.length; i++) {
    if (String(data[i][idxEmail]).trim().toLowerCase() === email.trim().toLowerCase()) {
      return {
        ok: true,
        email: email,
        name: data[i][idxName] || email,
        dept: data[i][idxDept] || '-',
        role: String(data[i][idxRole] || 'employee').toLowerCase()
      };
    }
  }
  return { ok: false, message: 'บัญชี ' + email + ' ยังไม่ได้ถูกเพิ่มในระบบ กรุณาติดต่อผู้ดูแลระบบให้เพิ่มชื่อในชีต Users' };
}

/* ================= บทเรียน ================= */

function getCourses() {
  const user = requireLogin_();
  const isAdmin = (user.role === 'admin' || user.role === 'hr');
  const now = new Date();
  const baseUrl = ScriptApp.getService().getUrl();

  return COURSES.map(c => {
    const scheduled = !!(c.publishAt && new Date(c.publishAt) > now);
    const locked = scheduled && !isAdmin; // พนักงานเห็นหัวข้อได้ แต่เปิดอ่านเนื้อหาไม่ได้จนถึงเวลา

    // บทเรียนที่ฝังเป็นหน้าเว็บย่อยแยกต่างหาก (เช่น เครื่องมือฝึกแบบโต้ตอบ) ใช้ embedPage แทน content ตรงๆ
    const embeddedContent = c.embedPage
      ? '<iframe src="' + baseUrl + '?page=' + c.embedPage + '" style="width:100%;height:820px;border:none;border-radius:10px;" title="' + c.title + '"></iframe>' +
        '<p style="margin-top:10px;font-size:12.5px;"><a href="' + baseUrl + '?page=' + c.embedPage + '" target="_blank" rel="noopener">เปิดแบบเต็มหน้าจอในแท็บใหม่ ↗</a></p>'
      : (c.content || null);

    return {
      id: c.id,
      title: c.title,
      desc: c.desc,
      thumbnail: c.thumbnail || null,
      category: c.category || 'ทั่วไป',
      type: c.type,
      // ไม่ส่งเนื้อหา/คำถามไปเลยถ้ายังไม่เผยแพร่และไม่ใช่แอดมิน กันดักอ่านผ่าน dev tools ล่วงหน้า
      content: locked ? null : embeddedContent,
      quizEmbedUrl: (!locked && c.quizEmbed) ? baseUrl + '?page=' + c.quizEmbed : null,
      videoUrl: locked ? null : (c.videoUrl || null),
      // (c.quiz || []) กันพังกรณีบทเรียนไม่มีแบบทดสอบเลย
      questions: locked ? [] : (c.quiz || []).map(q => ({ q: q.q, options: q.options })),
      publishAt: c.publishAt || null,
      scheduled: scheduled,
      locked: locked
    };
  });
}



/* ================= ความคืบหน้าการอ่าน/ดูเนื้อหา ================= */
function getMyProgress() {
  const user = requireLogin_();
  const sh = getSheet_(SHEET_PROGRESS);
  const data = sh.getDataRange().getValues();
  const contentDone = {};
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).toLowerCase() === user.email.toLowerCase()) {
      contentDone[data[i][1]] = (data[i][2] === true || data[i][2] === 'TRUE');
    }
  }
  return contentDone;
}

function markContentDone(courseId) {
  const user = requireLogin_();
  const sh = getSheet_(SHEET_PROGRESS);
  const data = sh.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).toLowerCase() === user.email.toLowerCase() && data[i][1] === courseId) {
      sh.getRange(i + 1, 3).setValue(true);
      sh.getRange(i + 1, 4).setValue(new Date());
      return true;
    }
  }
  sh.appendRow([user.email, courseId, true, new Date()]);
  return true;
}

/* ================= ทำแบบทดสอบ ================= */
function submitQuiz(courseId, answersIndexArray) {
  const user = requireLogin_();
  const course = COURSES.find(c => c.id === courseId);
  if (!course) throw new Error('ไม่พบบทเรียนนี้');

  // กันข้าม UI ยิงคำขอตรง ๆ: เช็กว่าอ่าน/ดูเนื้อหาครบเงื่อนไขในชีตแล้วจริงหรือไม่
  const psh = getSheet_(SHEET_PROGRESS);
  const pdata = psh.getDataRange().getValues();
  let contentDone = false;
  for (let i = 1; i < pdata.length; i++) {
    if (String(pdata[i][0]).toLowerCase() === user.email.toLowerCase() &&
        pdata[i][1] === courseId &&
        (pdata[i][2] === true || pdata[i][2] === 'TRUE')) {
      contentDone = true;
      break;
    }
  }
  if (!contentDone) {
    throw new Error('กรุณาอ่านเนื้อหา/ดูคลิปให้ครบเงื่อนไขก่อนทำแบบทดสอบ');
  }

  let correctCount = 0;
  const details = course.quiz.map((q, i) => {
    const chosen = answersIndexArray[i];
    const correct = chosen === q.answer;
    if (correct) correctCount++;
    return {
      q: q.q,
      chosenIndex: (chosen === undefined ? null : chosen),
      chosenText: (chosen === null || chosen === undefined) ? '(ไม่ได้เลือกคำตอบ)' : q.options[chosen],
      correctIndex: q.answer,
      correctText: q.options[q.answer],
      correct: correct
    };
  });

  const total = course.quiz.length;
  const pass = (correctCount / total) >= PASS_THRESHOLD;
  const attemptId = Utilities.getUuid(); // ใช้ผูกลายเซ็นอิเล็กทรอนิกส์เข้ากับผลสอบครั้งนี้โดยเฉพาะ

  const sh = getSheet_(SHEET_ATTEMPTS);
  sh.appendRow([
    new Date(), user.email, user.name, user.dept,
    course.id, course.title, correctCount, total, pass,
    JSON.stringify(details), attemptId
  ]);

if (correctCount === total && course.id !== 'S1') {

    try { awardPointsIfEligible_(user, course, attemptId); } catch (e) { /* ไม่ให้ปัญหาเรื่องแต้มไปบล็อกการส่งผลสอบ */ }

  }

  return { score: correctCount, total: total, pass: pass, passThresholdPct: Math.round(PASS_THRESHOLD * 100), details: details, attemptId: attemptId };
}

/* ================= ประวัติของตัวเอง (พนักงานเห็นได้เฉพาะของตัวเอง) ================= */
function getMyHistory() {
  const user = requireLogin_();
  const mySignatures = readSignatures_().filter(s => s.email.toLowerCase() === user.email.toLowerCase());
  return readAttempts_()
    .filter(a => a.email.toLowerCase() === user.email.toLowerCase())
    .map(a => {
      const sig = mySignatures.find(s => s.attemptId === a.id);
      return Object.assign({}, a, { hasSignature: !!sig, signatureDataUrl: sig ? sig.signatureDataUrl : null });
    });
}

function readAttempts_() {
  const sh = getSheet_(SHEET_ATTEMPTS);
  const data = sh.getDataRange().getValues();
  const rows = [];
  for (let i = 1; i < data.length; i++) {
    const r = data[i];
    if (!r[1]) continue;
    rows.push({
      id: r[10] || '',
      date: Utilities.formatDate(new Date(r[0]), Session.getScriptTimeZone() || 'Asia/Bangkok', 'yyyy-MM-dd HH:mm'),
      email: String(r[1]),
      name: r[2],
      dept: r[3],
      courseId: r[4],
      title: r[5],
      score: r[6],
      total: r[7],
      pass: (r[8] === true || r[8] === 'TRUE'),
      details: r[9] ? JSON.parse(r[9]) : []
    });
  }
  return rows;
}

/* ================= ลายเซ็นอิเล็กทรอนิกส์ (เซ็นหลังทำข้อสอบผ่าน เพื่อดึงไปใช้ในแบบฟอร์มบันทึกการอบรมประจำเดือน) ================= */
function readSignatures_() {
  // ใช้ getSheetByName() ตรง ๆ (ไม่ใช่ getSheet_ ที่ throw) เพราะฟังก์ชันนี้ถูกเรียกจาก getMyHistory()
  // ทุกครั้งที่พนักงานเปิดหน้าเว็บ — ถ้ายังไม่ได้สร้างชีต "Signatures" (เช่น เพิ่งอัปเดตโค้ดแต่ยังไม่ได้ทำตาม
  // SETUP_GUIDE.md ขั้นตอนสร้างชีตใหม่) ต้องไม่ทำให้หน้าภาพรวม/บทเรียนทั้งหมดพังไปด้วย จึงคืนค่าว่างแทนการ throw
  const sh = ss_().getSheetByName(SHEET_SIGNATURES);
  if (!sh) return [];
  const data = sh.getDataRange().getValues();
  const rows = [];
  for (let i = 1; i < data.length; i++) {
    const r = data[i];
    if (!r[1]) continue;
    rows.push({
      date: Utilities.formatDate(new Date(r[0]), Session.getScriptTimeZone() || 'Asia/Bangkok', 'yyyy-MM-dd HH:mm'),
      email: String(r[1]),
      name: r[2],
      dept: r[3],
      courseId: r[4],
      courseTitle: r[5],
      attemptId: r[6],
      signatureDataUrl: r[7]
    });
  }
  return rows;
}

// พนักงานเรียกหลังทำข้อสอบผ่านและวาดลายเซ็นบนหน้าเว็บ (signatureDataUrl คือรูปจาก <canvas>.toDataURL('image/png'))
// ตรวจสอบฝั่งเซิร์ฟเวอร์ว่า attemptId นี้เป็นผลสอบที่ "ผ่านจริง" และเป็นของผู้ที่ล็อกอินอยู่จริง กันการปลอมแปลง/เซ็นแทนคนอื่น
function saveSignature(attemptId, signatureDataUrl) {
  const user = requireLogin_();
  if (!signatureDataUrl || String(signatureDataUrl).indexOf('data:image') !== 0) {
    throw new Error('ข้อมูลลายเซ็นไม่ถูกต้อง กรุณาลองเซ็นใหม่อีกครั้ง');
  }
  const match = readAttempts_().find(a => a.id === attemptId && a.email.toLowerCase() === user.email.toLowerCase() && a.pass);
  if (!match) {
    throw new Error('ไม่พบผลสอบที่ผ่านเกณฑ์ตรงกับรายการนี้ หรือคุณไม่มีสิทธิ์ลงชื่อสำหรับผลสอบนี้');
  }
  const sh = getSheet_(SHEET_SIGNATURES);
  sh.appendRow([new Date(), user.email, user.name, user.dept, match.courseId, match.title, attemptId, signatureDataUrl]);
  return true;
}

/* ================= สิทธิ์ผู้ดูแลระบบ (Admin / HR / หัวหน้างาน) ================= */
function requireLogin_() {
  const user = getCurrentUser();
  if (!user.ok) throw new Error(user.message);
  return user;
}

function requireAdmin_() {
  const user = requireLogin_();
  if (['admin', 'hr'].indexOf(user.role) === -1) {
    throw new Error('คุณไม่มีสิทธิ์เข้าถึงข้อมูลนี้');
  }
  return user;
}

/* ================= มุมมอง Admin: ภาพรวมพนักงานทุกแผนก ================= */
// อ่านสถานะ "อ่าน/ดูเนื้อหาแล้วหรือยัง" ของพนักงานทุกคนในครั้งเดียว (ใช้ประกอบการตัดสิน
// สถานะ 3 แบบต่อบทเรียนในหน้า Admin: ผ่านแล้ว / ยังไม่ผ่าน (เข้าเรียนแล้ว) / ยังไม่เข้าเรียน)
function readAllProgress_() {
  const sh = getSheet_(SHEET_PROGRESS);
  const data = sh.getDataRange().getValues();
  const map = {}; // { emailLower: { courseId: true } }
  for (let i = 1; i < data.length; i++) {
    const email = String(data[i][0]).toLowerCase();
    const courseId = data[i][1];
    const done = (data[i][2] === true || data[i][2] === 'TRUE');
    if (!done) continue;
    if (!map[email]) map[email] = {};
    map[email][courseId] = true;
  }
  return map;
}

// บทที่ผลสอบถูกบันทึกภายใต้รหัสบทอื่น (แบบจำลองติดสาย EKG ของบท c16 บันทึกเป็น EKG-placement)
const COURSE_ATTEMPT_ALIAS = { c16: 'EKG-placement' };

function getAllEmployeesSummary() {
  requireAdmin_();
  const sh = getSheet_(SHEET_USERS);
  const data = sh.getDataRange().getValues();
  const headers = data[0];
  const idxEmail = headers.indexOf('Email');
  const idxName = headers.indexOf('Name');
  const idxDept = headers.indexOf('Department');
  const idxRole = headers.indexOf('Role');
  let idxPos = headers.indexOf('Position');
if (idxPos === -1) idxPos = headers.indexOf('ตำแหน่ง');

  const attempts = readAttempts_();
  const progressMap = readAllProgress_();
  const employees = [];
  for (let i = 1; i < data.length; i++) {
    const role = String(data[i][idxRole] || 'employee').toLowerCase();
    const email = data[i][idxEmail];
    const isSelfAdminLearner = String(email).toLowerCase() === 'sawitree.t83@gmail.com';
    if ((role === 'admin' || role === 'hr') && !isSelfAdminLearner) continue; // แสดงเฉพาะพนักงานที่ต้องเรียน + บัญชีของสาวิตรีที่เรียนเองด้วย
    const emailLower = String(email).toLowerCase();
    const mine = attempts.filter(a => a.email.toLowerCase() === emailLower);
    const quizCount = mine.length;
    const avg = quizCount ? Math.round(mine.reduce((s, a) => s + (a.score / a.total * 100), 0) / quizCount) : 0;
    const wrongTotal = mine.reduce((s, a) => s + a.details.filter(d => !d.correct).length, 0);
        // CPR / ACLS (S1): ตัดสินจากผลฝึกจริงรายบทบาท ตามตำแหน่ง — RN ต้องผ่านครบ 4 บทบาท, PN/NA ต้องผ่าน Airway
    const posTxt = idxPos > -1 ? String(data[i][idxPos] || '').toUpperCase() : '';
    const isPn = posTxt.indexOf('PN') > -1 || posTxt.indexOf('NA') > -1 || posTxt.indexOf('ผู้ช่วย') > -1;
    const cprDone = {};
    mine.forEach(a => { if (a.pass && String(a.courseId).indexOf('CPR-') === 0) cprDone[a.courseId] = true; });
    const cprNeed = isPn ? ['CPR-airway'] : CPR_SUB_LESSONS.map(l => 'CPR-' + l.id);
    const cprHave = cprNeed.filter(id => cprDone[id]).length;
    const cprOk = cprHave === cprNeed.length;
    const cprStarted = mine.some(a => String(a.courseId).indexOf('CPR-') === 0);
    const cprNote = isPn
      ? 'PN/NA · ' + (cprOk ? 'Airway ✓' : 'ต้องผ่าน Airway')
      : 'RN · ' + cprHave + '/' + cprNeed.length + ' บทบาท';

    const completedCourseIds = [...new Set(mine.filter(a => a.pass).map(a => a.courseId))]
      .filter(id => id !== 'S1' && String(id).indexOf('CPR-') !== 0);
    if (cprOk) completedCourseIds.push('S1');
    Object.keys(COURSE_ATTEMPT_ALIAS).forEach(cid => {   // ผ่านด้วยรหัสบทที่ผูกกัน → นับเป็นผ่านของบทหลักแทน
      const k = completedCourseIds.indexOf(COURSE_ATTEMPT_ALIAS[cid]);
      if (k > -1) { completedCourseIds.splice(k, 1); if (completedCourseIds.indexOf(cid) < 0) completedCourseIds.push(cid); }
    });

    // สถานะรายบทเรียนต่อคน เพื่อให้ Admin เห็นชัดว่าใครยังไม่ผ่านบทเรียนใดโดยไม่ต้องกดดูรายละเอียด
    const courseStatus = COURSES.map(c => {
      if (c.id === 'S1') {
        const started = cprStarted || !!(progressMap[emailLower] && progressMap[emailLower].S1);
        return { id: c.id, title: c.title, status: cprOk ? 'passed' : (started ? 'not_passed' : 'not_started'), note: cprNote };
      }
      const passed = completedCourseIds.indexOf(c.id) > -1;
      if (passed) return { id: c.id, title: c.title, status: 'passed' };
      const started = !!(progressMap[emailLower] && progressMap[emailLower][c.id]) || mine.some(a => a.courseId === c.id || a.courseId === COURSE_ATTEMPT_ALIAS[c.id]);
      return { id: c.id, title: c.title, status: started ? 'not_passed' : 'not_started' };
    });
    employees.push({
      email: email,
      name: data[i][idxName],
      dept: data[i][idxDept],
      completedCourses: completedCourseIds.length,
      totalCourses: COURSES.length,
      quizCount: quizCount,
      avgScore: avg,
      wrongTotal: wrongTotal,
      courseStatus: courseStatus
    });
  }
  return employees;
}

function getEmployeeDetail(email) {
  requireAdmin_();
  const emailLower = String(email).toLowerCase();
  const signatures = readSignatures_().filter(s => s.email.toLowerCase() === emailLower);
  return readAttempts_()
    .filter(a => a.email.toLowerCase() === emailLower)
    .map(a => {
      const sig = signatures.find(s => s.attemptId === a.id);
      return Object.assign({}, a, { hasSignature: !!sig, signatureDataUrl: sig ? sig.signatureDataUrl : null, signedDate: sig ? sig.date : null });
    });
}

/* ================= สร้างแบบฟอร์ม OJT (FR ของโรงพยาบาล) พร้อมลายเซ็น =================
   หลักการสำคัญ: ห้ามแก้ไขไฟล์/ชีตต้นแบบ (SHEET_OJT_TEMPLATE) เด็ดขาด เพราะเป็นแบบฟอร์มที่โรงพยาบาลกำหนด (Controlled Document)
   ทุกครั้งที่เรียกฟังก์ชันนี้ ระบบจะ "คัดลอก" ชีตต้นแบบไปเป็นชีตใหม่ก่อนเสมอ แล้วเติมข้อมูลลงในชีตสำเนานั้นเท่านั้น
   ชีตต้นแบบตัวจริงจะไม่ถูกแตะต้องไม่ว่ากรณีใด — และเติมให้เฉพาะ 3 ช่องที่ระบบมีข้อมูลจริงคือ ลำดับที่ / ชื่อ-สกุล / ลายเซ็น
   ส่วนช่องอื่น ๆ ในฟอร์ม (ตำแหน่ง, วันที่, วิธีประเมิน, ผ่าน/ไม่ผ่าน, แผนกอบรม, เวลา, สถานที่ ฯลฯ) เว้นว่างไว้ให้กรอกเองตามเดิม */
function buildOjtExportSheet(courseId) {
  requireAdmin_();
    const course = COURSES.find(c => c.id === courseId) || EKG_OJT_COURSES.find(c => c.id === courseId) || CPR_OJT_COURSES.find(c => c.id === courseId);
  if (!course) throw new Error('ไม่พบบทเรียนนี้');

  const ss = ss_();
  const template = ss.getSheetByName(SHEET_OJT_TEMPLATE);
  if (!template) {
    throw new Error('ไม่พบชีตต้นแบบ "' + SHEET_OJT_TEMPLATE + '" กรุณา Import ไฟล์แบบฟอร์ม OJT ของโรงพยาบาลเป็นแท็บใหม่ชื่อนี้ก่อน (ดูวิธีทำใน SETUP_GUIDE.md หัวข้อ "ลายเซ็นอิเล็กทรอนิกส์")');
  }

  // บางบทบันทึกลายเซ็นภายใต้รหัสอื่น (เช่น c16 ติดสาย EKG บันทึกเป็น EKG-placement) จึงต้องนับทั้งสองรหัส
  const sigIds = [courseId];
  if (COURSE_ATTEMPT_ALIAS[courseId]) sigIds.push(COURSE_ATTEMPT_ALIAS[courseId]);
  const signatures = readSignatures_().filter(s => sigIds.indexOf(String(s.courseId)) !== -1);
  const latestByEmail = {};
  signatures.forEach(s => { latestByEmail[s.email.toLowerCase()] = s; });
  const signedList = Object.values(latestByEmail);
  if (!signedList.length) {
    throw new Error('ยังไม่มีพนักงานคนใดเซ็นชื่อยืนยันสำหรับบทเรียนนี้ ยังสร้างแบบฟอร์มไม่ได้');
  }

  const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'Asia/Bangkok', 'yyyyMMdd_HHmmss');
  const copy = template.copyTo(ss).setName('OJT_' + course.id + '_' + stamp);
    try { ss.setActiveSheet(copy); ss.moveActiveSheet(ss.getNumSheets()); } catch (e) {}
  SpreadsheetApp.flush();

  const hdr = Ojt_fillHeader2_(copy, course);
  const FIRST_ROW = 13;
  const ROWS_PER_PERSON = 3;
  const COL_NAME = 4;  // D
  const COL_SIG  = 15; // O

   // จับคู่ชื่อแบบผ่อนปรน 3 ชั้น กันกรณีสะกดต่างกันเล็กน้อย เช่น สระซ้อน หรือพยัญชนะเกิน

  const norm  = s => String(s || '').replace(/\s+/g, '').trim();

  const dedup = s => norm(s).replace(/(.)\1+/g, '$1');                            // สุุ -> สุ

  const bare  = s => dedup(s).replace(/[ัิ-ฺ็-๎]/g, ''); // ตัดสระ/วรรณยุกต์

  const mapExact = {}, mapDedup = {}, mapBare = {};

  signedList.forEach(s => {

    mapExact[norm(s.name)]  = s;

    mapDedup[dedup(s.name)] = s;

    mapBare[bare(s.name)]   = s;

  });


  let matchedCount = 0;
  const failedNames = [];
   const noSigNames = [];
  const maxRows = copy.getMaxRows();

  function insertSignatureImage_(sig, blockStart) {
    // ใช้ความสูงของแถวที่ 1 และ 2 ของบล็อกรวมกัน เพื่อให้ลายเซ็นใหญ่ขึ้น
    const rowH1 = copy.getRowHeight(blockStart) || 20;
    const rowH2 = copy.getRowHeight(blockStart + 1) || 20;
    const targetH = Math.max(20, Math.min(60, rowH1 + rowH2 - 4));
    const parts = String(sig.signatureDataUrl).split(',');
    const meta = parts[0];
    const contentType = meta.substring(5, meta.indexOf(';'));
    const bytes = Utilities.base64Decode(parts[1]);
    const blob = Utilities.newBlob(bytes, contentType, 'signature.png');
    const img = copy.insertImage(blob, COL_SIG, blockStart);
    img.setWidth(Math.round(targetH * 2.4)).setHeight(targetH);
  }

  for (let blockStart = FIRST_ROW; blockStart + ROWS_PER_PERSON - 1 <= maxRows; blockStart += ROWS_PER_PERSON) {
    const nameInSheet = copy.getRange(blockStart, COL_NAME).getValue();
    const nameKey = norm(nameInSheet);
    if (!nameKey) continue;

    const sig = mapExact[nameKey]

             || mapDedup[dedup(nameInSheet)]

             || mapBare[bare(nameInSheet)];

     if (!sig) { noSigNames.push(String(nameInSheet).trim()); continue; }


    let inserted = false;
    for (let attempt = 1; attempt <= 3 && !inserted; attempt++) {
      try {
        insertSignatureImage_(sig, blockStart);
        SpreadsheetApp.flush();
        inserted = true;
      } catch (e) {
        if (attempt < 3) Utilities.sleep(attempt * 400);
      }
    }
    if (!inserted) failedNames.push(String(nameInSheet).trim());

    // ย้าย timestamp ลงมาอีก 1 บรรทัด เพื่อเปิดพื้นที่ให้ลายเซ็นใหญ่ขึ้น
    copy.getRange(blockStart + 2, COL_SIG).setValue(sig.date).setFontSize(8);

    matchedCount++;
  }

  SpreadsheetApp.flush();
    return {
    sheetUrl: ss.getUrl() + '#gid=' + copy.getSheetId(),
    count: matchedCount,
    sheetName: copy.getName(),
    failedNames: failedNames,
    noSigNames: noSigNames
  };
}

/* ================= รายงานสำหรับ Admin (ดาวน์โหลดเป็น CSV) ================= */
function buildReportCSV() {
  requireAdmin_();
  const attempts = readAttempts_();
  const header = ['วันที่', 'อีเมล', 'ชื่อ', 'แผนก', 'บทเรียน', 'คะแนน', 'เต็ม', 'ร้อยละ', 'ผลลัพธ์'];
  const rows = [header.map(csvEscape_).join(',')];
  attempts.forEach(a => {
    const pct = Math.round((a.score / a.total) * 100);
    rows.push([
      a.date, a.email, a.name, a.dept, a.title,
      a.score, a.total, pct, a.pass ? 'ผ่าน' : 'ไม่ผ่าน'
    ].map(csvEscape_).join(','));
  });
  return rows.join('\n');
}

function csvEscape_(v) {
  const s = String(v === null || v === undefined ? '' : v);
  if (s.indexOf(',') > -1 || s.indexOf('"') > -1 || s.indexOf('\n') > -1) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}
/* ================= ระบบสะสมแต้ม (Points) ================= */

const SHEET_POINTS = 'Points';

const SHEET_REDEMPTIONS = 'Redemptions';

const SHEET_CODESTOCK = 'CodeStock';

const CODESTOCK_LOW_THRESHOLD = 2;

const POINTS_TO_REDEEM = 50;

const POINTS_QUOTA_PER_COURSE = 5;

const POINTS_BY_RANK = [5, 4, 3, 2, 1]; // อันดับ 1-5 ที่ทำเต็ม 100% คนแรกในแต่ละบทเรียน

// ดึงรหัสถัดไปที่ยังไม่ถูกใช้จากคลัง (เรียงจากบนลงล่าง)

function getNextAvailableCode_() {

  const sh = getSheet_(SHEET_CODESTOCK);

  const data = sh.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {

    const status = String(data[i][2] || '').trim();

    if (status !== 'Used' && data[i][0]) {

      return { rowIndex: i + 1, serialNumber: data[i][0], pinCode: data[i][1] };

    }

  }

  return null;

}

// นับจำนวนรหัสที่เหลืออยู่ในคลัง (ยังไม่ถูกใช้)

function countAvailableCodes_() {

  const sh = getSheet_(SHEET_CODESTOCK);

  const data = sh.getDataRange().getValues();

  let count = 0;

  for (let i = 1; i < data.length; i++) {

    const status = String(data[i][2] || '').trim();

    if (status !== 'Used' && data[i][0]) count++;

  }

  return count;

}

// ทำเครื่องหมายว่ารหัสแถวนี้ถูกใช้ไปแล้ว พร้อมบันทึกว่าใครใช้เมื่อไหร่

function markCodeUsed_(rowIndex, user) {

  const sh = getSheet_(SHEET_CODESTOCK);

  sh.getRange(rowIndex, 3).setValue('Used');

  sh.getRange(rowIndex, 4).setValue(user.email);

  sh.getRange(rowIndex, 5).setValue(user.name);

  sh.getRange(rowIndex, 6).setValue(new Date());

}

// ส่งอีเมลแจ้งเตือนแอดมิน/HR ทุกคน เมื่อรหัสในคลังเหลือน้อย

function notifyAdminLowStock_(remaining) {

  try {

    const data = getSheet_(SHEET_USERS).getDataRange().getValues();

    const headers = data[0];

    const idxEmail = headers.indexOf('Email');

    const idxRole = headers.indexOf('Role');

    const adminEmails = [];

    for (let i = 1; i < data.length; i++) {

      const role = String(data[i][idxRole] || '').toLowerCase();

      if (role === 'admin' || role === 'hr') adminEmails.push(data[i][idxEmail]);

    }

    if (!adminEmails.length) return;

    MailApp.sendEmail({

      to: adminEmails.join(','),

      subject: '⚠️ รหัส LINE credit เหลือน้อย (' + remaining + ' รหัส)',

      body: 'ระบบสะสมแต้มพนักงาน OPD1 แจ้งเตือน: รหัส Serial Number/PIN สำหรับแลก LINE credit ในชีต "CodeStock" เหลืออยู่เพียง ' + remaining + ' รหัสเท่านั้น กรุณาเติมรหัสใหม่เข้าไปในชีตโดยเร็ว เพื่อไม่ให้พนักงานแลกแต้มไม่ได้'

    });

  } catch (e) { /* ไม่ให้ error เรื่องอีเมลไปกระทบการแลกแต้มหลัก */ }

}

// ให้แอดมินเช็คสต็อกคงเหลือจากหน้าเว็บได้

function getCodeStockCount() {

  requireAdmin_();

  return { remaining: countAvailableCodes_(), threshold: CODESTOCK_LOW_THRESHOLD };

}


// เรียกจาก submitQuiz() เมื่อทำได้เต็ม 100% เท่านั้น ไม่ทำให้การส่งข้อสอบพังแม้แต้มจะ error
function awardPointsIfEligible_(user, course, attemptId) {
  if (!canEarnPoints_(user)) return;   // หัวหน้า (Position มีคำว่า หัวหน้า) / admin / hr ไม่สะสมแต้ม
  const sh = getSheet_(SHEET_POINTS);
  const data = sh.getDataRange().getValues();

  // เคยได้แต้มจากบทเรียนนี้ไปแล้วหรือยัง (คนเดิม ได้ครั้งเดียวต่อบทเรียน)
  let countForCourse = 0;
  for (let i = 1; i < data.length; i++) {
    if (data[i][4] === course.id) {
      countForCourse++;
      if (String(data[i][1]).toLowerCase() === user.email.toLowerCase()) return; // เคยได้แล้ว ไม่ให้ซ้ำ
    }
  }

  if (countForCourse >= POINTS_QUOTA_PER_COURSE) return; // เต็มโควต้า 5 คนแรกของบทเรียนนี้แล้ว

  if (getPointsBalance_(user.email) >= POINTS_TO_REDEEM) return; // แต้มค้างครบ 50 ต้องแลกก่อนถึงจะสะสมเพิ่มได้

  const rank = countForCourse + 1;
  const points = POINTS_BY_RANK[rank - 1];
  sh.appendRow([new Date(), user.email, user.name, user.dept, course.id, course.title, rank, points, attemptId]);
}

// ยอดแต้มปัจจุบัน = แต้มที่ได้ทั้งหมด - แต้มที่เคยกดแลกไปแล้วทั้งหมด (กดแลก = หักทันที ไม่รอแอดมิน)
function getPointsBalance_(email) {
  const emailLower = String(email).toLowerCase();

  const earnData = getSheet_(SHEET_POINTS).getDataRange().getValues();
  let earned = 0;
  for (let i = 1; i < earnData.length; i++) {
    if (String(earnData[i][1]).toLowerCase() === emailLower) earned += Number(earnData[i][7]) || 0;
  }

  const redData = getSheet_(SHEET_REDEMPTIONS).getDataRange().getValues();
  let redeemed = 0;
  for (let i = 1; i < redData.length; i++) {
    if (String(redData[i][1]).toLowerCase() === emailLower) redeemed += Number(redData[i][4]) || 0;
  }

  return earned - redeemed;
}

// เรียกจากหน้า "เช็คแต้มสะสม" ของพนักงาน
function getMyPoints() {
  const user = requireLogin_();
  const emailLower = user.email.toLowerCase();
  const tz = Session.getScriptTimeZone() || 'Asia/Bangkok';

  const earnData = getSheet_(SHEET_POINTS).getDataRange().getValues();
  const history = [];
  for (let i = 1; i < earnData.length; i++) {
    if (String(earnData[i][1]).toLowerCase() === emailLower) {
      history.push({
        date: Utilities.formatDate(new Date(earnData[i][0]), tz, 'dd/MM/yyyy HH:mm'),
        courseTitle: earnData[i][5],
        rank: earnData[i][6],
        points: earnData[i][7]
      });
    }
  }
  history.reverse();

  const redData = getSheet_(SHEET_REDEMPTIONS).getDataRange().getValues();

  let pending = null;

  const fulfilledList = [];

  for (let i = 1; i < redData.length; i++) {

    if (String(redData[i][1]).toLowerCase() === emailLower) {

      const status = redData[i][5];

      const row = {

        date: Utilities.formatDate(new Date(redData[i][0]), tz, 'dd/MM/yyyy HH:mm'),

        points: redData[i][4],

        serialNumber: redData[i][6],

        pinCode: redData[i][7],

        fulfilledDate: redData[i][8] ? Utilities.formatDate(new Date(redData[i][8]), tz, 'dd/MM/yyyy HH:mm') : null

      };

      if (status === 'Pending') pending = row;

      else if (status === 'Fulfilled') fulfilledList.push(row);

    }

  }


  return {
    balance: getPointsBalance_(user.email),
    toRedeem: POINTS_TO_REDEEM,
    canRedeem: getPointsBalance_(user.email) >= POINTS_TO_REDEEM && !pending,
    hasPending: !!pending,
    pending: pending,
    fulfilled: fulfilledList.length ? fulfilledList[fulfilledList.length - 1] : null,
    history: history
  };
}

// กดปุ่ม "แลกแต้ม" — หักแต้มทันที แล้วสร้างคำขอให้แอดมินไปกรอกลิงก์เติม LINE credit ตามจริง
function requestRedeem() {

  const user = requireLogin_();

  const balance = getPointsBalance_(user.email);

  if (balance < POINTS_TO_REDEEM) throw new Error('แต้มสะสมยังไม่ถึง ' + POINTS_TO_REDEEM + ' แต้ม ไม่สามารถแลกได้');

  const sh = getSheet_(SHEET_REDEMPTIONS);

  const data = sh.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {

    if (String(data[i][1]).toLowerCase() === user.email.toLowerCase() && data[i][5] === 'Pending') {

      throw new Error('คุณมีคำขอแลกแต้มที่รอดำเนินการอยู่แล้ว กรุณารอแอดมินติดต่อกลับก่อน');

    }

  }

  const code = getNextAvailableCode_();

  if (!code) {

    // รหัสในคลังหมด บันทึกเป็นสถานะรอ ให้แอดมินเติมรหัส/กรอกมือทีหลัง

    sh.appendRow([new Date(), user.email, user.name, user.dept, balance, 'Pending', '', '', '', '']);

    return { ok: true, points: balance, autoFilled: false };

  }

  sh.appendRow([new Date(), user.email, user.name, user.dept, balance, 'Fulfilled', code.serialNumber, code.pinCode, new Date(), 'ระบบอัตโนมัติ']);

  markCodeUsed_(code.rowIndex, user);

  const remaining = countAvailableCodes_();

  if (remaining < CODESTOCK_LOW_THRESHOLD) notifyAdminLowStock_(remaining);

  return { ok: true, points: balance, autoFilled: true, serialNumber: code.serialNumber, pinCode: code.pinCode };

}


/* ---------- ฝั่ง Admin: จัดการคำขอแลกแต้ม ---------- */
function getPendingRedemptions() {
  requireAdmin_();
  const sh = getSheet_(SHEET_REDEMPTIONS);
  const data = sh.getDataRange().getValues();
  const tz = Session.getScriptTimeZone() || 'Asia/Bangkok';
  const out = [];
  for (let i = 1; i < data.length; i++) {
    if (data[i][5] === 'Pending') {
      out.push({
        rowIndex: i + 1,
        date: Utilities.formatDate(new Date(data[i][0]), tz, 'dd/MM/yyyy HH:mm'),
        email: data[i][1],
        name: data[i][2],
        dept: data[i][3],
        points: data[i][4]
      });
    }
  }
  return out;
}

// แอดมินกรอกลิงก์/รหัสเติม LINE credit จริงที่ส่งให้พนักงานแล้ว เพื่อบันทึกไว้และให้ขึ้นในหน้าแต้มของพนักงานคนนั้น
function fulfillRedemption(rowIndex, serialNumber, pinCode) {

  const admin = requireAdmin_();

  const sh = getSheet_(SHEET_REDEMPTIONS);

  sh.getRange(rowIndex, 6).setValue('Fulfilled');

  sh.getRange(rowIndex, 7).setValue(serialNumber);

  sh.getRange(rowIndex, 8).setValue(pinCode);

  sh.getRange(rowIndex, 9).setValue(new Date());

  sh.getRange(rowIndex, 10).setValue(admin.name);

  return { ok: true };

}
/* ==================================================================

   รายงานกระดาษคำตอบรายบุคคล + ส่งออกข้อมูลรายข้อ

   ทุกชื่อขึ้นต้นด้วย Exam_ หรือ getExam / buildExam กันชนกับของเดิม

   ================================================================== */

function Exam_requireAdmin_() {

  var u = requireLogin_();

  var role = String(u.role || '').toLowerCase();

  if (role !== 'admin' && role !== 'hr') throw new Error('เฉพาะผู้ดูแลระบบเท่านั้น');

  return u;

}

function Exam_rows_(sheetName) {

  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);

  if (!sh) return [];

  var v = sh.getDataRange().getValues();

  if (v.length < 2) return [];

  var head = v[0].map(function (h) { return String(h).trim(); });

  var out = [];

  for (var i = 1; i < v.length; i++) {

    var blank = v[i].every(function (c) { return String(c).trim() === ''; });

    if (blank) continue;

    var o = {};

    head.forEach(function (h, j) { o[h] = v[i][j]; });

    out.push(o);

  }

  return out;

}

function Exam_fmt_(d) {

  if (d instanceof Date) return Utilities.formatDate(d, Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm น.');

  return String(d || '');

}

/** รายชื่อพนักงาน + บทเรียน สำหรับช่องเลือกในหน้าเว็บ */

function getExamFilters() {

  Exam_requireAdmin_();

  var users = Exam_rows_('Users')
  .filter(function (u) {
    return String(u.Email || '').trim() !== '';
  })

    .map(function (u) {

      return { email: String(u.Email).trim(), name: String(u.Name || u.Email), dept: String(u.Department || '') };

    });

  var seen = {}, courses = [];

  Exam_rows_('Attempts').forEach(function (a) {

    var id = String(a.CourseId || '');

    if (!id || seen[id]) return;

    seen[id] = 1;

    courses.push({ id: id, title: String(a.CourseTitle || id) });

  });

  return { users: users, courses: courses };

}

/** ดึงกระดาษคำตอบ  opts = { email:'', courseId:'', latestOnly:true } */

function getExamPapers(opts) {

  Exam_requireAdmin_();

  opts = opts || {};

  var wantEmail  = String(opts.email || '').trim().toLowerCase();

  var wantCourse = String(opts.courseId || '').trim();

  var latestOnly = opts.latestOnly !== false;

  var users = {};

  Exam_rows_('Users').forEach(function (u) {

    users[String(u.Email || '').trim().toLowerCase()] =

      { name: String(u.Name || ''), dept: String(u.Department || ''), role: String(u.Role || '').toLowerCase() };

  });

  var sigs = {};

  Exam_rows_('Signatures').forEach(function (s) {

    var id = String(s.AttemptId || '').trim();

    if (!id) return;

    sigs[id] = {

      url:  String(s.SignatureDataUrl || ''),

            when: Exam_fmt_(s.Timestamp || s.Date)

    };

  });



  var out = [];

  Exam_rows_('Attempts').forEach(function (a) {

    var email = String(a.Email || '').trim().toLowerCase();

    if (!email) return;

    var info = users[email] || {};

    if (wantEmail && email !== wantEmail) return;

    if (wantCourse && String(a.CourseId || '') !== wantCourse) return;

    var details = [];

    try { details = JSON.parse(a.DetailsJSON || '[]'); } catch (e) { details = []; }

    out.push({

      attemptId: String(a.AttemptId || ''),

      email: email,

      name: info.name || String(a.Name || email),

      dept: info.dept || String(a.Department || ''),

      courseId: String(a.CourseId || ''),

      courseTitle: String(a.CourseTitle || ''),

      score: Number(a.Score || 0),

      total: Number(a.Total || 0),

      pass: (a.Pass === true || String(a.Pass).toUpperCase() === 'TRUE'),

      when: Exam_fmt_(a.Timestamp),

      whenRaw: (a.Timestamp instanceof Date) ? a.Timestamp.getTime() : 0,

      signature: (sigs[String(a.AttemptId || '').trim()] || {}).url  || '',

      signedAt:  (sigs[String(a.AttemptId || '').trim()] || {}).when || '',

      hasSig:    !!(sigs[String(a.AttemptId || '').trim()] || {}).url,



      items: details.map(function (d, i) {

        return {

          no: i + 1,

          q: String(d.q || ''),

          chosen: String(d.chosenText || '(ไม่ได้ตอบ)'),

          answer: String(d.correctText || ''),

          correct: !!d.correct

        };

      })

    });

  });

  out.sort(function (x, y) { return y.whenRaw - x.whenRaw; });

  if (latestOnly) {

    var seen = {}, keep = [];

    out.forEach(function (p) {

      var k = p.email + '|' + p.courseId;

      if (!seen[k]) { seen[k] = 1; keep.push(p); }

    });

    out = keep;

  }

  return out;

}

/** สร้างชีตข้อมูลรายข้อสำหรับวิเคราะห์ต่อ (1 แถว = 1 คำถาม) */

function buildExamStatsSheet(opts) {

  Exam_requireAdmin_();

  var papers = getExamPapers(opts);

  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var name = 'ExamStats_' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd_HHmmss');

  var sh = ss.insertSheet(name);

  var rows = [[

    'วันที่ทำ', 'อีเมล', 'ชื่อ-สกุล', 'แผนก', 'รหัสบทเรียน', 'บทเรียน',

    'คะแนน', 'คะแนนเต็ม', 'ร้อยละ', 'ผลการสอบ',

    'ข้อที่', 'คำถาม', 'คำตอบที่เลือก', 'คำตอบที่ถูก', 'ถูก/ผิด', 'เซ็นชื่อแล้ว'

  ]];

  papers.forEach(function (p) {

    var pct = p.total ? Math.round(p.score / p.total * 100) : 0;

    var head = [p.when, p.email, p.name, p.dept, p.courseId, p.courseTitle,

                p.score, p.total, pct, p.pass ? 'ผ่าน' : 'ไม่ผ่าน'];

    if (!p.items.length) {

      rows.push(head.concat(['', '', '', '', '', p.signature ? 'ใช่' : 'ไม่']));

      return;

    }

    p.items.forEach(function (it) {

      rows.push(head.concat([it.no, it.q, it.chosen, it.answer,

                             it.correct ? 'ถูก' : 'ผิด', p.signature ? 'ใช่' : 'ไม่']));

    });

  });

  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);

  sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold').setBackground('#e8eefc');

  sh.setFrozenRows(1);

  sh.autoResizeColumns(1, rows[0].length);

  return { url: ss.getUrl() + '#gid=' + sh.getSheetId(), sheetName: name, rows: rows.length - 1 };

}
function Exam_debugSign() {

  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var sh = ss.getSheetByName('Signatures');

  Logger.log('ชีต Signatures: ' + (sh ? 'พบ' : '*** ไม่พบ — ชื่อชีตอาจสะกดต่างกัน ***'));

  if (!sh) {

    Logger.log('ชีตที่มีอยู่จริง: ' + ss.getSheets().map(function (x) { return x.getName(); }).join(' | '));

    return;

  }

  Logger.log('หัวคอลัมน์: ' + sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].join(' | '));

  var sigRows = Exam_rows_('Signatures');

  Logger.log('จำนวนแถวลายเซ็น: ' + sigRows.length);

  if (sigRows.length) {

    var r = sigRows[0];

    Logger.log('ตัวอย่าง AttemptId ในชีตลายเซ็น: [' + r.AttemptId + ']');

    Logger.log('ความยาวข้อมูลรูป: ' + String(r.SignatureDataUrl || '').length + ' ตัวอักษร');

  }

  var att = Exam_rows_('Attempts');

  Logger.log('จำนวนแถวผลสอบ: ' + att.length);

  if (att.length) {

    Logger.log('ตัวอย่าง AttemptId ในชีตผลสอบ: [' + att[att.length - 1].AttemptId + ']');

  }

  var ids = {};

  sigRows.forEach(function (s) { ids[String(s.AttemptId || '').trim()] = 1; });

  var hit = att.filter(function (a) { return ids[String(a.AttemptId || '').trim()]; }).length;

  Logger.log('>>> ผลสอบที่จับคู่ลายเซ็นได้: ' + hit + ' จาก ' + att.length + ' แถว');

}
/** กระดาษคำตอบของตัวเอง — ใช้อีเมลของผู้ล็อกอินเท่านั้น ไม่รับค่าจากหน้าเว็บ */

function getMyExamPapers() {

  var u  = requireLogin_();

  var me = String(u.email || '').trim().toLowerCase();

  if (!me) return [];

  var users = {};

  Exam_rows_('Users').forEach(function (x) {

    users[String(x.Email || '').trim().toLowerCase()] =

      { name: String(x.Name || ''), dept: String(x.Department || '') };

  });

  var sigs = {};

  Exam_rows_('Signatures').forEach(function (s) {

    var id = String(s.AttemptId || '').trim();

    if (!id) return;

    sigs[id] = { url: String(s.SignatureDataUrl || ''), when: Exam_fmt_(s.Timestamp || s.Date) };

  });

  var info = users[me] || {};

  var out = [];

  Exam_rows_('Attempts').forEach(function (a) {

    if (String(a.Email || '').trim().toLowerCase() !== me) return;

    var details = [];

    try { details = JSON.parse(a.DetailsJSON || '[]'); } catch (e) { details = []; }

    var id = String(a.AttemptId || '').trim();

    out.push({

      email: me,

      name: info.name || String(a.Name || me),

      dept: info.dept || String(a.Department || ''),

      courseId: String(a.CourseId || ''),

      courseTitle: String(a.CourseTitle || ''),

      score: Number(a.Score || 0),

      total: Number(a.Total || 0),

      pass: (a.Pass === true || String(a.Pass).toUpperCase() === 'TRUE'),

      when: Exam_fmt_(a.Timestamp || a.Date),

      whenRaw: (a.Timestamp instanceof Date) ? a.Timestamp.getTime()

             : (a.Date instanceof Date ? a.Date.getTime() : 0),

      signature: (sigs[id] || {}).url  || '',

      signedAt:  (sigs[id] || {}).when || '',

      items: details.map(function (d, i) {

        return {

          no: i + 1,

          q: String(d.q || ''),

          chosen: String(d.chosenText || '(ไม่ได้ตอบ)'),

          answer: String(d.correctText || ''),

          correct: !!d.correct

        };

      })

    });

  });

  out.sort(function (x, y) { return y.whenRaw - x.whenRaw; });

  // เอาเฉพาะครั้งล่าสุดของแต่ละบทเรียน

  var seen = {}, keep = [];

  out.forEach(function (p) {

    if (!seen[p.courseId]) { seen[p.courseId] = 1; keep.push(p); }

  });

  return keep;

}
/** จัดรูปลายเซ็นทุกรูปในชีตที่เปิดอยู่ ให้พอดีช่องและอยู่กึ่งกลาง */
function Ojt_fitSignatures() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getActiveSheet();
  var imgs = sh.getImages();

  if (!imgs.length) {
    ss.toast('ไม่พบรูปในชีตนี้ — เปิดแท็บฟอร์ม OJT ที่สร้างไว้ก่อน แล้วรันใหม่', 'ไม่มีอะไรให้จัด', 8);
    return 0;
  }

  var padX = 6, padY = 4;    // เว้นขอบในช่อง (พิกเซล) ปรับได้ตามชอบ
  var n = 0;

  imgs.forEach(function (img) {
    var cell   = img.getAnchorCell();
    var merged = cell.getMergedRanges();
    var rng    = (merged && merged.length) ? merged[0] : cell;

    var r0 = rng.getRow(), c0 = rng.getColumn();

    var boxW = 0, boxH = 0;
    for (var c = 0; c < rng.getNumColumns(); c++) boxW += sh.getColumnWidth(c0 + c);
    for (var r = 0; r < rng.getNumRows();    r++) boxH += sh.getRowHeight(r0 + r);

    var maxW = Math.max(10, boxW - padX * 2);
    var maxH = Math.max(10, boxH - padY * 2);

    var w = img.getWidth(), h = img.getHeight();
    if (!w || !h) return;

    var k  = Math.min(maxW / w, maxH / h, 1);   // ย่ออย่างเดียว ไม่ขยาย
    var nw = Math.max(1, Math.round(w * k));
    var nh = Math.max(1, Math.round(h * k));

    img.setWidth(nw).setHeight(nh);
    img.setAnchorCell(sh.getRange(r0, c0));
    img.setAnchorCellXOffset(Math.max(0, Math.round((boxW - nw) / 2)));
    img.setAnchorCellYOffset(Math.max(0, Math.round((boxH - nh) / 2)));
    n++;
  });

  ss.toast('จัดลายเซ็นให้พอดีช่องแล้ว ' + n + ' รูป', 'เสร็จสิ้น', 6);
  return n;
}
/** ล็อกลายเซ็นทุกรูปในชีตที่เปิดอยู่ ให้อยู่ในกรอบคอลัมน์ P–T และ 2 แถวแรกของบล็อก */

function Ojt_lockSignatures() {

  /* ===== ค่าที่ปรับได้ ===== */

  var COL_FIRST      = 16;   // P  (A=1, B=2, ... P=16)

  var COL_LAST       = 20;   // T

  var FIRST_ROW      = 13;   // แถวแรกของบล็อกพนักงานคนแรก

  var ROWS_PER_PERSON = 3;   // 1 คนใช้กี่แถว

  var ROWS_FOR_SIG   = 2;    // ลายเซ็นกินกี่แถวจากแถวแรกของบล็อก (13-14)

  var PAD            = 4;    // เว้นขอบในกรอบ (พิกเซล)

  /* ========================= */

  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var sh = ss.getActiveSheet();

  var imgs = sh.getImages();

  if (!imgs.length) {

    ss.toast('ไม่พบรูปในชีตนี้ — เปิดแท็บฟอร์ม OJT ก่อน แล้วรันใหม่', 'ไม่มีอะไรให้จัด', 8);

    return 0;

  }

  // ความกว้างรวมของกรอบ P–T

  var boxW = 0;

  for (var c = COL_FIRST; c <= COL_LAST; c++) boxW += sh.getColumnWidth(c);

  var n = 0, skipped = 0;

  imgs.forEach(function (img) {

    var nowRow = img.getAnchorCell().getRow();

    // รูปนี้เป็นของพนักงานคนที่เท่าไร คิดจากแถวที่มันอยู่ตอนนี้

    var idx = Math.floor((nowRow - FIRST_ROW) / ROWS_PER_PERSON);

    if (idx < 0) { skipped++; return; }              // รูปที่อยู่เหนือตาราง เช่น โลโก้ ไม่ต้องยุ่ง

    var top = FIRST_ROW + idx * ROWS_PER_PERSON;     // แถวบนของบล็อกคนนี้

    var boxH = 0;

    for (var r = 0; r < ROWS_FOR_SIG; r++) boxH += sh.getRowHeight(top + r);

    var maxW = Math.max(10, boxW - PAD * 2);

    var maxH = Math.max(10, boxH - PAD * 2);

    var w = img.getWidth(), h = img.getHeight();

    if (!w || !h) return;

    // ย่อเฉพาะเมื่อเกินกรอบ ถ้าอยู่ในกรอบอยู่แล้วคงขนาดเดิม

    var k = Math.min(maxW / w, maxH / h, 1);

    var nw = Math.max(1, Math.round(w * k));

    var nh = Math.max(1, Math.round(h * k));

    if (k < 1) img.setWidth(nw).setHeight(nh);

    img.setAnchorCell(sh.getRange(top, COL_FIRST));

    img.setAnchorCellXOffset(Math.max(0, Math.round((boxW - nw) / 2)));

    img.setAnchorCellYOffset(Math.max(0, Math.round((boxH - nh) / 2)));

    n++;

  });

  ss.toast('ล็อกตำแหน่งลายเซ็นแล้ว ' + n + ' รูป'

         + (skipped ? ' (ข้าม ' + skipped + ' รูปที่อยู่นอกตาราง)' : ''), 'เสร็จสิ้น', 6);

  return n;

}
/** เติมหัวฟอร์ม OJT: หลักสูตร / วันที่ / เวลา / ถึงเวลา
 *  ค้นหาจากข้อความป้ายกำกับในฟอร์ม แล้วเขียนลงช่องถัดไปทางขวา */
function Ojt_fillHeader_(sh, course) {
  var TZ = Session.getScriptTimeZone() || 'Asia/Bangkok';

  var rows = Math.min(14, sh.getMaxRows());
  var cols = Math.min(30, sh.getMaxColumns());
  var vals = sh.getRange(1, 1, rows, cols).getValues();

  var key = function (t) { return String(t == null ? '' : t).replace(/\s+/g, ''); };

  function put(label, value, exact) {
    if (!value) return false;
    for (var r = 0; r < vals.length; r++) {
      for (var c = 0; c < vals[r].length; c++) {
        var t = key(vals[r][c]);
        if (!t) continue;
        var hit = exact ? (t === label) : (t.indexOf(label) !== -1);
        if (!hit) continue;
        var cell = sh.getRange(r + 1, c + 2);
        var m = cell.getMergedRanges();
        if (m.length) cell = m[0];
        cell.setValue(value);
        return true;
      }
    }
    return false;
  }

  var d = course.publishAt ? new Date(course.publishAt) : null;
  if (d && isNaN(d.getTime())) d = null;

  var dateStr  = d ? Utilities.formatDate(d, TZ, 'dd/MM/yyyy') : '';
  var timeFrom = d ? Utilities.formatDate(d, TZ, 'HH:mm') : '';
  var timeTo   = d ? Utilities.formatDate(new Date(d.getTime() + 60 * 60 * 1000), TZ, 'HH:mm') : '';

  put('หลักสูตร', course.title);
  put('วัน/เดือน/ปี', dateStr);
  put('ถึงเวลา', timeTo);        // ต้องทำก่อน "เวลา" เสมอ
  put('เวลา', timeFrom, true);   // true = ต้องตรงเป๊ะทั้งช่อง

  return { date: dateStr, from: timeFrom, to: timeTo, hasPublishDate: !!d };
}
/** เติมหัวฟอร์ม OJT — รองรับป้ายกำกับที่เป็นเซลล์รวม */
function Ojt_fillHeader2_(sh, course) {
  var TZ = Session.getScriptTimeZone() || 'Asia/Bangkok';

  var rows = Math.min(14, sh.getMaxRows());
  var cols = Math.min(30, sh.getMaxColumns());
  var vals = sh.getRange(1, 1, rows, cols).getValues();

  var key = function (t) { return String(t == null ? '' : t).replace(/\s+/g, ''); };

  function put(label, value, exact) {
    if (!value) return false;

    for (var r = 0; r < vals.length; r++) {
      for (var c = 0; c < vals[r].length; c++) {
        var t = key(vals[r][c]);
        if (!t) continue;

        var hit = exact ? (t === label) : (t.indexOf(label) !== -1);
        if (!hit) continue;

        // หาขอบขวาสุดของช่องป้าย (เผื่อป้ายเป็นเซลล์รวม) แล้วข้ามไปช่องถัดไป
        var labelCell = sh.getRange(r + 1, c + 1);
        var lm = labelCell.getMergedRanges();
        var col = lm.length ? lm[0].getLastColumn() + 1 : c + 2;

        var target = sh.getRange(r + 1, col);
        var tm = target.getMergedRanges();
        if (tm.length) target = tm[0].getCell(1, 1);   // ถ้าช่องปลายทางเป็นเซลล์รวม ให้เขียนที่มุมซ้ายบน

        target.setValue(value);
        return true;
      }
    }
    return false;
  }

  var d = course.publishAt ? new Date(course.publishAt) : null;
  if (d && isNaN(d.getTime())) d = null;

  var dateStr  = d ? Utilities.formatDate(d, TZ, 'dd/MM/yyyy') : '';
  var timeFrom = d ? Utilities.formatDate(d, TZ, 'HH:mm') : '';
  var timeTo   = d ? Utilities.formatDate(new Date(d.getTime() + 60 * 60 * 1000), TZ, 'HH:mm') : '';

  put('หลักสูตร', course.title);
  put('วัน/เดือน/ปี', dateStr);
  put('ถึงเวลา', timeTo);
  put('เวลา', timeFrom, true);

  return { date: dateStr, from: timeFrom, to: timeTo, hasPublishDate: !!d };
}
/** สร้างฟอร์ม OJT แล้วส่งออกเป็น PDF ขนาด A4 พร้อมพิมพ์ */

function buildOjtExportPdf(courseId) {

  var PORTRAIT = true;   // true = แนวตั้ง · false = แนวนอน (ถ้าตารางตกขอบให้เปลี่ยนเป็น false)

  var res = buildOjtExportSheet(courseId);          // สร้างแท็บฟอร์มตามปกติก่อน

  var ss  = ss_();

  var gid = String(res.sheetUrl).split('#gid=')[1];

  var url = 'https://docs.google.com/spreadsheets/d/' + ss.getId() + '/export'

          + '?format=pdf'

          + '&gid=' + gid

          + '&size=A4'

          + '&portrait=' + (PORTRAIT ? 'true' : 'false')

          + '&fitw=true'                 // ย่อให้พอดีความกว้างหน้ากระดาษ

          + '&gridlines=false'           // ไม่พิมพ์เส้นตารางของ Google

          + '&printtitle=false'

          + '&sheetnames=false'

          + '&pagenumbers=false'

          + '&top_margin=0.35&bottom_margin=0.35&left_margin=0.35&right_margin=0.35';

    return {
    pdfUrl: url,

    sheetUrl: res.sheetUrl,

    sheetName: res.sheetName,

    count: res.count

  };

}
function Ojt_testPdf() { return buildOjtExportPdf('c4'); }
function Ojt_showPdfUrl() {
  var r = buildOjtExportPdf('c4');
  Logger.log('pdfUrl = [' + r.pdfUrl + ']');
  Logger.log('sheetUrl = [' + r.sheetUrl + ']');
}

/* ===== ระบบล็อกรหัสผ่านก่อนเข้าใช้งาน (ใช้ร่วมกันทั้ง 3 หน้า) ===== */
function checkAppPassword(pw) {
  var saved = PropertiesService.getScriptProperties().getProperty('APP_PASSWORD') || '';
  return saved !== '' && String(pw || '') === saved;
}


function checkFiles_run() {
  ['index', 'ShiftRequest', 'AdminShift', 'KpiGame'].forEach(function (name) {
    try {
      var c = HtmlService.createHtmlOutputFromFile(name).getContent();
      Logger.log(name
        + '  ->  NBSP = ' + ((c.match(/\u00A0/g) || []).length)
        + ' , ตัวล่องหน = ' + ((c.match(/[\u200B-\u200F\u2060\uFEFF\u00AD]/g) || []).length)
        + ' , ความยาว = ' + c.length);
    } catch (e) {
      Logger.log(name + '  ->  เปิดไม่ได้: ' + e.message);
    }
  });
}
function jsCheck_run() {
  ['index', 'ShiftRequest', 'AdminShift', 'KpiGame'].forEach(function (name) {
    var c = HtmlService.createTemplateFromFile(name).evaluate().getContent();
    var re = /<script[^>]*>([\s\S]*?)<\/script>/g;
    var m, i = 0;
    while ((m = re.exec(c)) !== null) {
      i++;
      try {
        new Function(m[1]);
        Logger.log(name + ' script#' + i + '  ->  OK  (ยาว ' + m[1].length + ')');
      } catch (e) {
        Logger.log(name + ' script#' + i + '  ->  *** พัง *** ' + e.message);
      }
    }
  });

  Logger.log('---------- index บรรทัด 100-130 ----------');
  var idx = HtmlService.createTemplateFromFile('index').evaluate().getContent().split('\n');
  for (var n = 100; n <= 130 && n <= idx.length; n++) {
    Logger.log(n + ': ' + idx[n - 1]);
  }
}

/* ================= แต้มสะสม: สิทธิ์ และรายงานสำหรับแอดมิน ================= */
// role ที่ "ไม่มีสิทธิสะสมแต้ม" — หัวหน้าแผนกให้ใส่ Role = head ในชีต Users
var POINTS_BLOCKED_ROLES = ['admin', 'hr', 'head'];

// คำในคอลัมน์ Position ที่ถือว่าเป็นหัวหน้า (ไม่มีสิทธิสะสมแต้ม)
var POINTS_HEAD_KEYWORD = 'หัวหน้า';

function isHeadByPosition_(email) {
  if (!email) return false;
  var data = getSheet_(SHEET_USERS).getDataRange().getValues();
  var h = data[0], iEmail = h.indexOf('Email'), iPos = h.indexOf('Position');
  if (iEmail < 0 || iPos < 0) return false;
  var key = String(email).trim().toLowerCase();
  for (var i = 1; i < data.length; i++) {
    if (String(data[i][iEmail]).trim().toLowerCase() === key) {
      return String(data[i][iPos] || '').indexOf(POINTS_HEAD_KEYWORD) >= 0;
    }
  }
  return false;
}

function canEarnPoints_(user) {
  var role = String((user && user.role) || 'employee').toLowerCase();
  if (POINTS_BLOCKED_ROLES.indexOf(role) !== -1) return false;      // admin / hr / head
  return !isHeadByPosition_(user && user.email);                     // คอลัมน์ Position มีคำว่า หัวหน้า
}

// ตารางแต้มของพนักงานทุกคน (เรียกได้เฉพาะแอดมิน / HR)
function getAllEmployeePoints() {
  requireAdmin_();
  var tz = Session.getScriptTimeZone() || 'Asia/Bangkok';

  var users = getSheet_(SHEET_USERS).getDataRange().getValues();
  var h = users[0];
  var iEmail = h.indexOf('Email'), iName = h.indexOf('Name'), iDept = h.indexOf('Department'),
      iRole = h.indexOf('Role'), iPos = h.indexOf('Position');

  var rows = {}, order = [];
  for (var i = 1; i < users.length; i++) {
    var email = String(users[i][iEmail] || '').trim();
    if (!email) continue;
    var role = String(users[i][iRole] || 'employee').toLowerCase();
    var pos = iPos >= 0 ? String(users[i][iPos] || '') : '';
    var isHead = pos.indexOf(POINTS_HEAD_KEYWORD) >= 0;
    var key = email.toLowerCase();
    rows[key] = {
      email: email,
      name: String(users[i][iName] || email),
      dept: String(users[i][iDept] || '-'),
      role: role,
      position: pos,
      canEarn: POINTS_BLOCKED_ROLES.indexOf(role) === -1 && !isHead,
      earned: 0, redeemed: 0, balance: 0, lessons: 0, pending: 0, lastEarn: ''
    };
    order.push(key);
  }

  var pts = getSheet_(SHEET_POINTS).getDataRange().getValues();
  var lastDate = {};
  for (var p = 1; p < pts.length; p++) {
    var k = String(pts[p][1] || '').toLowerCase();
    if (!rows[k]) continue;
    rows[k].earned += Number(pts[p][7]) || 0;
    rows[k].lessons++;
    var d = pts[p][0];
    if (d instanceof Date && (!lastDate[k] || d > lastDate[k])) {
      lastDate[k] = d;
      rows[k].lastEarn = Utilities.formatDate(d, tz, 'dd/MM/yyyy');
    }
  }

  var red = getSheet_(SHEET_REDEMPTIONS).getDataRange().getValues();
  for (var r = 1; r < red.length; r++) {
    var k2 = String(red[r][1] || '').toLowerCase();
    if (!rows[k2]) continue;
    rows[k2].redeemed += Number(red[r][4]) || 0;
    if (String(red[r][5]) === 'Pending') rows[k2].pending++;
  }

  var out = [];
  for (var j = 0; j < order.length; j++) {
    var row = rows[order[j]];
    row.balance = row.earned - row.redeemed;
    out.push(row);
  }
  out.sort(function (a, b) {
    if (b.balance !== a.balance) return b.balance - a.balance;
    if (b.earned !== a.earned) return b.earned - a.earned;
    return String(a.name).localeCompare(String(b.name));
  });
  return out;
}
