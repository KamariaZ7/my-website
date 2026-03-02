import { useState } from "react";

export default function Page2 () {
  // ข้อมูลเมนูอาหารจำลอง แยกตามหมวดหมู่ พร้อมที่อยู่แบบละเอียด
  const foodList = [
    // มื้อเช้า
    { id: 1, category: 'breakfast', name: 'โจ๊กหมูตับไข่ลวก', price: '45 - 55 บาท', location: 'โจ๊กปริ๊นซ์ บางรัก', address: 'เลขที่ 1391 ถนนเจริญกรุง แขวงสีลม เขตบางรัก กรุงเทพมหานคร 10500' },
    { id: 2, category: 'breakfast', name: 'ต้มเลือดหมูจิงจูฉ่าย', price: '50 - 60 บาท', location: 'นายเอ็ก ต้มเลือดหมู', address: 'เลขที่ 442 ซอย 9 ถนนเยาวราช แขวงสัมพันธวงศ์ เขตสัมพันธวงศ์ กรุงเทพมหานคร 10100' },
    // มื้อกลางวัน
    { id: 3, category: 'lunch', name: 'กะเพราหมูกรอบไข่ดาว', price: '50 - 60 บาท', location: 'ร้านตามสั่งเจ๊จง', address: 'เลขที่ 34/1 ถนนพระราม 4 แขวงคลองเตย เขตคลองเตย กรุงเทพมหานคร 10110' },
    { id: 4, category: 'lunch', name: 'ก๋วยเตี๋ยวเรือน้ำตก', price: '20 - 45 บาท', location: 'ก๋วยเตี๋ยวเรือป๋ายักษ์', address: 'เลขที่ 2/11 รอบอนุสาวรีย์ชัยสมรภูมิ แขวงทุ่งพญาไท เขตราชเทวี กรุงเทพมหานคร 10400' },
    // มื้อเย็น
    { id: 5, category: 'dinner', name: 'ชาบู / หมูกระทะ', price: '199 - 299 บาท', location: 'ตุ้ย หมูกระทะ', address: 'เลขที่ 200 ถนนเจริญนคร แขวงสำเหร่ เขตธนบุรี กรุงเทพมหานคร 10600' },
    { id: 6, category: 'dinner', name: 'ส้มตำ - ไก่ย่าง', price: '100 - 150 บาท', location: 'พระราม 9 ไก่ย่าง', address: 'เลขที่ 54 ถนนพระราม 9 แขวงหัวหมาก เขตบางกะปิ กรุงเทพมหานคร 10240' },
    // ลดน้ำหนัก
    { id: 7, category: 'diet', name: 'สลัดอกไก่ย่างน้ำสลัดงาใส', price: '80 - 120 บาท', location: 'โจนส์ สลัด (Jones Salad)', address: 'ชั้น G เอสพลานาด รัชดาภิเษก แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400' },
    { id: 8, category: 'diet', name: 'สุกี้น้ำอกไก่ล้วน (ไม่ใส่วุ้นเส้น)', price: '50 - 70 บาท', location: 'ร้านสุกี้คลีน เอลวิส', address: 'เลขที่ 200/2 ซอยยศเส แขวงวัดเทพศิรินทร์ เขตป้อมปราบศัตรูพ่าย กรุงเทพมหานคร 10100' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('lunch');
  const [selectedFood, setSelectedFood] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);

  // ฟังก์ชันเปลี่ยนหมวดหมู่
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSelectedFood(null); // รีเซ็ตผลลัพธ์เมื่อเปลี่ยนหมวดหมู่
  };

  // ฟังก์ชันสำหรับสุ่มอาหาร
  const handleRandomFood = () => {
    setIsSpinning(true);
    setSelectedFood(null);
    
    // กรองเมนูตามหมวดหมู่ที่เลือก
    const filteredFoods = foodList.filter(food => food.category === selectedCategory);
    
    // จำลองเวลาสุ่มเพื่อความสมจริง (0.5 วินาที)
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * filteredFoods.length);
      setSelectedFood(filteredFoods[randomIndex]);
      setIsSpinning(false);
    }, 500); 
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>วันนี้กินอะไรดี?</h2>
      <p style={styles.subtext}>เลือกมื้ออาหาร แล้วให้เราช่วยสุ่มเมนูพร้อมพิกัดร้านให้คุณ</p>

      {/* กลุ่มปุ่มเลือกหมวดหมู่ */}
      <div style={styles.categoryGroup}>
        <button 
          onClick={() => handleCategoryChange('breakfast')} 
          style={selectedCategory === 'breakfast' ? styles.activeTab : styles.tab}
        >
          มื้อเช้า
        </button>
        <button 
          onClick={() => handleCategoryChange('lunch')} 
          style={selectedCategory === 'lunch' ? styles.activeTab : styles.tab}
        >
          มื้อกลางวัน
        </button>
        <button 
          onClick={() => handleCategoryChange('dinner')} 
          style={selectedCategory === 'dinner' ? styles.activeTab : styles.tab}
        >
          มื้อเย็น
        </button>
        <button 
          onClick={() => handleCategoryChange('diet')} 
          style={selectedCategory === 'diet' ? styles.activeTab : styles.tab}
        >
          ลดน้ำหนัก
        </button>
      </div>

      <button 
        onClick={handleRandomFood} 
        disabled={isSpinning}
        style={{
          ...styles.button,
          backgroundColor: isSpinning ? '#F2EAD3' : '#F4991A',
          color: isSpinning ? '#344F1F' : '#F9F5F0',
          cursor: isSpinning ? 'not-allowed' : 'pointer'
        }}
      >
        {isSpinning ? 'กำลังหาร้านเด็ด...' : 'สุ่มเมนูอาหารเลย!'}
      </button>

      {/* แสดงผลลัพธ์เมื่อสุ่มเสร็จ */}
      {selectedFood && !isSpinning && (
        <div style={styles.resultCard}>
          <h3 style={styles.foodName}>{selectedFood.name}</h3>
          <div style={styles.details}>
            <p style={styles.detailText}>
              ราคาประมาณ: <span>{selectedFood.price}</span>
            </p>
            <p style={styles.detailText}>
              ชื่อร้าน: <span>{selectedFood.location}</span>
            </p>
            <p style={styles.detailText}>
              ที่อยู่: <span>{selectedFood.address}</span>
            </p>
          </div>
          
          {/* แสดงแผนที่ Google Maps โดยใช้ Iframe */}
          <div style={styles.mapContainer}>
            <iframe
              title="google-map"
              width="100%"
              height="250"
              style={{ border: 0, borderRadius: '8px' }}
              loading="lazy"
              allowFullScreen
              src={`https://maps.google.com/maps?q=${encodeURIComponent(selectedFood.location)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}


const styles = {
  container: {
    padding: '40px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    fontFamily: 'sans-serif',
    backgroundColor: '#F9F5F0' // สีครีมอ่อน (พื้นหลัง)
  },
  heading: {
    fontSize: '28px',
    color: '#344F1F', // สีเขียวเข้ม
    marginBottom: '10px',
    fontWeight: 'bold'
  },
  subtext: {
    color: '#344F1F', // สีเขียวเข้ม
    marginBottom: '20px',
    fontSize: '16px',
    textAlign: 'center'
  },
  categoryGroup: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  tab: {
    padding: '8px 16px',
    border: '1px solid #344F1F', // สีเขียวเข้ม
    borderRadius: '20px',
    backgroundColor: '#F9F5F0',
    color: '#344F1F', // สีเขียวเข้ม
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.2s ease'
  },
  activeTab: {
    padding: '8px 16px',
    border: '1px solid #344F1F', // สีเขียวเข้ม
    borderRadius: '20px',
    backgroundColor: '#344F1F', // สีเขียวเข้ม
    color: '#F9F5F0', // สีครีมอ่อน
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.2s ease'
  },
  button: {
    padding: '12px 28px',
    fontSize: '18px',
    border: 'none',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    transition: 'all 0.2s ease'
  },
  resultCard: {
    marginTop: '30px',
    backgroundColor: '#ffffffff', // พื้นหลังการ์ดสีขาว
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.08)',
    width: '100%',
    maxWidth: '500px',
    textAlign: 'center',
    borderTop: '5px solid #F4991A' // แถบขอบบนสีส้ม
  },
  foodName: {
    color: '#F4991A', // สีส้ม
    fontSize: '24px',
    margin: '0 0 15px 0',
    fontWeight: 'bold'
  },
  details: {
    textAlign: 'left',
    backgroundColor: '#F2EAD3', // สีเบจ
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '15px'
  },
  detailText: {
    margin: '8px 0',
    color: '#344F1F', // สีเขียวเข้ม
    fontSize: '15px'
  },
  mapContainer: {
    width: '100%',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  }
};