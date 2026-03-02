import { useState, useEffect, useRef } from "react";

export default function Page3() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  
  // สถานะการเปลี่ยนหน้า
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCrashed, setIsCrashed] = useState(false); // สถานะเว็บแกล้งล่ม
  
  // อุปสรรคที่ 1: สลับตำแหน่ง Input
  const [isSwapped, setIsSwapped] = useState(false);
  
  // อุปสรรคที่ 2: ปุ่มวิ่งหนี (เอาลูกเล่นหายตัวออกแล้ว)
  const [buttonStyle, setButtonStyle] = useState({});
  
  // ข้อความเยาะเย้ย
  const [systemMessage, setSystemMessage] = useState("กรุณากรอกข้อมูลให้ครบถ้วนเพื่อดำเนินการต่อ");

  // Timers
  const typingTimer = useRef(null);

  const resetTypingTimer = () => {
    if (typingTimer.current) clearTimeout(typingTimer.current);
    
    // ถ้าหยุดพิมพ์เกิน 2 วินาที (2000 ms) จะล้างข้อมูลทิ้ง
    typingTimer.current = setTimeout(() => {
      if (firstName !== "" || lastName !== "") {
        setFirstName("");
        setLastName("");
        setSystemMessage("คุณพิมพ์ช้าเกินไป ระบบได้ล้างข้อมูลเพื่อความปลอดภัย!");
      }
    }, 2000);
  };

  const handleFirstNameChange = (e) => {
    setFirstName(e.target.value);
    setIsSwapped(!isSwapped);
    setSystemMessage("เร็วเข้า! อย่าหยุดพิมพ์!");
    resetTypingTimer();
  };

  const handleLastNameChange = (e) => {
    setLastName(e.target.value);
    setIsSwapped(!isSwapped);
    setSystemMessage("สู้ๆ! ใกล้เสร็จแล้ว (มั้ง)");
    resetTypingTimer();
  };

  const handleFocus = (e) => {
    const randomChance = Math.random();
    if (randomChance > 0.7) {
      e.target.blur();
      setSystemMessage("อุ๊ย ลื่น! ลองคลิกใหม่นะ");
    }
  };

  // ด่านที่ 2: ปุ่มวิ่งหนี (ขยับทันทีเมื่อเมาส์ชี้)
  const handleButtonHover = () => {
    const randomX = Math.floor(Math.random() * 400) - 200;
    const randomY = Math.floor(Math.random() * 300) - 150;
    
    setButtonStyle({
      transform: `translate(${randomX}px, ${randomY}px)`,
      transition: "transform 0.15s ease-out" // ให้ปุ่มสไลด์หนีแบบเห็นภาพ
    });
    setSystemMessage("แน่จริงก็กดให้โดนสิ!");
  };

  // ด่านที่ 6: เมื่อกดปุ่ม Submit สำเร็จ สุ่มโอกาสเจอเว็บล่ม
  const handleSubmit = () => {
    if (typingTimer.current) clearTimeout(typingTimer.current);
    
    // มีโอกาส 50% ที่เว็บจะแกล้งล่ม
    if (Math.random() > 0.5) {
      setIsCrashed(true);
    } else {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setIsSubmitted(false);
    setIsCrashed(false);
    setSystemMessage("กลับมาทรมานกันต่อเถอะ!");
    setButtonStyle({});
  };

  useEffect(() => {
    return () => {
      if (typingTimer.current) clearTimeout(typingTimer.current);
    };
  }, []);

  // ==========================================
  // ส่วนแสดงผล 1: หน้าแกล้งเว็บล่ม (Fake Crash)
  // ==========================================
  if (isCrashed) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundColor: '#F1F3F4', color: '#202124', fontFamily: 'sans-serif', textAlign: 'center', padding: '2rem', position: 'relative' }}>
        <h1 style={{ fontSize: '4rem', margin: '0 0 1rem 0' }}>😵</h1>
        <h2 style={{ fontSize: '2rem', fontWeight: 'normal', marginBottom: '1rem' }}>502 Bad Gateway</h2>
        <p style={{ color: '#5F6368', marginBottom: '2rem', maxWidth: '400px', lineHeight: '1.6' }}>
          อุ๊ปส์! ดูเหมือนเซิร์ฟเวอร์จะทนรับความพยายามของคุณไม่ไหว ระบบทำงานผิดพลาด กรุณารีเซ็ตหน้าเว็บใหม่
        </p>
        
        {/* ปุ่มหลอก: กดแล้วหน้าเว็บโหลดใหม่จริง ข้อมูลหายหมด */}
        <button 
          onClick={() => window.location.reload()}
          style={{ backgroundColor: '#1A73E8', color: '#FFF', border: 'none', padding: '0.8rem 2rem', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
        >
          รีโหลดหน้าเว็บ (Reload Page)
        </button>

        {/* ปุ่มจริง (แบบเนียนๆ): ซ่อนไว้มุมขวาล่าง ตัวเล็กๆ สีกลืนกับพื้นหลัง */}
        <button 
          onClick={() => {
            setIsCrashed(false);
            setSystemMessage("รอดตัวไปนะ... แต่ครั้งหน้าไม่แน่!");
          }}
          style={{ position: 'absolute', bottom: '15px', right: '15px', fontSize: '10px', color: '#B0B0B0', background: 'transparent', border: 'none', cursor: 'pointer', opacity: 0.6 }}
        >
          แอบกลับไปหน้าฟอร์ม
        </button>
      </div>
    );
  }

  // ==========================================
  // ส่วนแสดงผล 2: หน้าเมื่อกด Submit สำเร็จ
  // ==========================================
  if (isSubmitted) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '2rem', backgroundColor: '#F0F4F8', color: '#102A43', fontFamily: 'sans-serif' }}>
        <div style={{ width: '100%', maxWidth: '600px', backgroundColor: '#FFFFFF', padding: '3rem 2rem', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#27AB83' }}>
            🎉 คุณทำสำเร็จแล้ว! 🎉
          </h1>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', fontSize: '1.1rem', color: '#486581', textAlign: 'left', backgroundColor: '#F0F4F8', padding: '2rem', borderRadius: '8px' }}>
            <p><strong>1.</strong> สุดยอดมาก! คุณมีความอดทนระดับพระกาฬที่กดปุ่มนั้นได้</p>
            <p><strong>2.</strong> ระบบได้รับชื่อ <strong>"{firstName || "ไม่ระบุ"}"</strong> และนามสกุล <strong>"{lastName || "ไม่ระบุ"}"</strong> ของคุณแล้ว</p>
            <p><strong>3.</strong> แต่เผอิญว่า... โปรแกรมเมอร์ลืมเขียนโค้ดต่อกับ Database</p>
            <p><strong>4.</strong> ดังนั้นข้อมูลที่คุณลำบากกรอกมาทั้งหมด เลยปลิวหายไปในอากาศ 💨</p>
            <p style={{ color: '#D64545', fontWeight: 'bold', textAlign: 'center', marginTop: '1rem', fontSize: '1.2rem' }}>
              🤡 ยินดีด้วย! คุณเพิ่งทำลายเวลาชีวิตอันมีค่าไปอีกหลายนาที เพื่ออ่านข้อความนี้! 🤡
            </p>
          </div>

          <button 
            onClick={handleReset}
            style={{ marginTop: '2.5rem', backgroundColor: '#243B53', color: '#FFFFFF', padding: '0.8rem 2rem', border: 'none', borderRadius: '6px', fontSize: '1rem', cursor: 'pointer', transition: '0.2s' }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#102A43'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#243B53'}
          >
            อยากลองลำบากอีกรอบไหม? (คลิกเลย)
          </button>

        </div>
      </div>
    );
  }

  // ==========================================
  // ส่วนแสดงผล 3: หน้าฟอร์มปกติ (หน้าทรมานผู้ใช้)
  // ==========================================
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', padding: '2rem', backgroundColor: '#F0F4F8', color: '#102A43', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#D64545', textAlign: 'center' }}>
        The Unusable Form
      </h1>
      <p style={{ marginBottom: '2rem', color: '#486581' }}>
        ฟอร์มที่กรอกยากที่สุดในโลก ทดสอบความอดทนของคุณ
      </p>

      <div style={{ width: '100%', maxWidth: '500px', backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        <div style={{ padding: '0.8rem', backgroundColor: '#FFE3E3', borderLeft: '4px solid #D64545', color: '#A61B1B', fontSize: '0.9rem', borderRadius: '4px', minHeight: '40px', display: 'flex', alignItems: 'center' }}>
          {systemMessage}
        </div>

        <div style={{ display: 'flex', flexDirection: isSwapped ? 'column-reverse' : 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: '#486581' }}>ชื่อ (First Name)</label>
            <input 
              type="text"
              value={firstName}
              onChange={handleFirstNameChange}
              onFocus={handleFocus}
              placeholder="กรอกชื่อของคุณ..."
              style={{ padding: '0.8rem', border: '1px solid #BCCCDC', borderRadius: '6px', fontSize: '1rem', outline: 'none' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', color: '#486581' }}>นามสกุล (Last Name)</label>
            <input 
              type="text"
              value={lastName}
              onChange={handleLastNameChange}
              onFocus={handleFocus}
              placeholder="กรอกนามสกุลของคุณ..."
              style={{ padding: '0.8rem', border: '1px solid #BCCCDC', borderRadius: '6px', fontSize: '1rem', outline: 'none' }}
            />
          </div>

        </div>

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', position: 'relative', height: '50px' }}>
          <button 
            onMouseEnter={handleButtonHover}
            onClick={handleSubmit}
            style={{ 
              ...buttonStyle, 
              backgroundColor: '#243B53', 
              color: '#FFFFFF', 
              padding: '0.8rem 2rem', 
              border: 'none', 
              borderRadius: '6px', 
              fontSize: '1rem', 
              cursor: 'pointer', 
              position: 'absolute', 
              zIndex: 10
            }}
          >
            Submit
          </button>
        </div>

      </div>
    </div>
  );
}