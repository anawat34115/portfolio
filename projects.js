// ข้อมูลผลงานจริงทั้งหมดในพอร์ตโฟลิโอของ Apex Dev (ปรับปรุงรายการใหม่และลบลิงก์ GitHub)
const projectsData = [
    {
        id: 1,
        category: "wordpress",
        tagBadge: "WordPress Landing Page",
        name: "Phuket Wrestling Club",
        img: "assets/projects/phuketwrestlingclub.webp",
        imgAlt: "Phuket Wrestling Club Website",
        shortDesc: "เว็บไซต์หน้าเดียวแบบพื้นฐาน แนะนำสมาคมกีฬามวยปล้ำภูเก็ต ให้ข้อมูลการฝึกซ้อมและรายละเอียดที่ครบถ้วนในหน้าเดียว",
        desc: "เว็บไซต์แนะนำสมาคมมวยปล้ำในจังหวัดภูเก็ต พัฒนาขึ้นด้วย WordPress โครงสร้างมินิมอลหน้าเดียว (Landing Page) เหมาะสำหรับการให้ข้อมูลทั่วไปแก่ผู้ที่สนใจและข้อมูลติดต่อที่รวดเร็ว",
        features: [
            "จัดทำเป็นเว็บไซต์หน้าเดียว (Landing Page) มี 5 Sections หลัก",
            "แสดงประวัติการทำงาน ข้อมูลตารางการฝึกซ้อม และช่องทางการเดินทาง",
            "มีปุ่มโทรออกและลิงก์ Line ให้ผู้ใช้สามารถติดต่อสอบถามข้อมูลได้ทันที",
            "โหลดหน้าเว็บได้รวดเร็วและรองรับการใช้งานบนมือถือ 100%"
        ],
        cardTech: ["WordPress", "Responsive UI", "Custom Form"],
        modalTech: ["WordPress", "HTML5", "CSS3", "PHP", "Contact Form 7"],
        liveLink: "https://phuketwrestlingclub.com/"
    },
    {
        id: 2,
        category: "wordpress",
        tagBadge: "WordPress Landing Page",
        name: "DJK Equipment",
        img: "assets/projects/djkequipment.webp",
        imgAlt: "DJK Equipment Website",
        shortDesc: "เว็บไซต์หน้าเดียวสำหรับธุรกิจจำหน่ายเครื่องจักรและอุปกรณ์อุตสาหกรรม โชว์ข้อมูลบริการและสินค้าแบบกระชับ",
        desc: "เว็บไซต์หน้าเดียวที่ออกแบบเพื่อความน่าเชื่อถือของธุรกิจอุปกรณ์อุตสาหกรรม โดยนำเสนอข้อมูลแบรนด์ บริการหลัก และแกลเลอรีรูปภาพอุปกรณ์การทำงานเพื่อดึงดูดลูกค้าองค์กร",
        features: [
            "สร้างโครงสร้างเว็บไซต์หน้าเดียวสไตล์ Corporate Landing Page",
            "จัดแสดงรายละเอียดสินค้าหลัก แกลเลอรีภาพการทำงานจริง และรายชื่อลูกค้าที่ไว้วางใจ",
            "ติดตั้งฟอร์มรับข้อมูลติดต่อกลับอัตโนมัติผ่านทางอีเมลแอดมิน",
            "ความเร็วการใช้งานดีเยี่ยมเพื่อรองรับการทำโฆษณาออนไลน์ (Google Ads)"
        ],
        cardTech: ["WordPress", "SEO Ready", "Contact Form"],
        modalTech: ["WordPress", "Elementor", "Contact Form 7", "Responsive Design"],
        liveLink: "https://djkequipment.com/"
    },
    {
        id: 3,
        category: "wordpress",
        tagBadge: "WordPress Landing Page",
        name: "Aquarich Pool",
        img: "assets/projects/aquarichpool.webp",
        imgAlt: "Aquarich Pool Website",
        shortDesc: "เว็บไซต์หน้าเดียวสำหรับธุรกิจสร้างและวางระบบสระว่ายน้ำครบวงจร โชว์ภาพผลงานสร้างความน่าเชื่อถือ",
        desc: "เว็บไซต์แนะนำบริการรับสร้างสระว่ายน้ำและบำรุงรักษาระบบน้ำ ออกแบบขึ้นมาเพื่อแสดงตัวอย่างผลงานที่ผ่านมา (Portfolio Gallery) ของบริษัท เพื่อช่วยเพิ่มอัตราการปิดการขายสำหรับลูกค้าองค์กรและบ้านพักอาศัย",
        features: [
            "สร้างหน้า Landing Page แสดงประเภทของสระว่ายน้ำ และขั้นตอนการดำเนินงาน",
            "แกลเลอรีรูปภาพผลงานก่อนและหลังสร้างสระว่ายน้ำ (Before/After Showcase)",
            "จัดทำตารางค่าบริการประเมินราคาเบื้องต้น และปุ่มเชื่อมต่อไปยัง Line Chat",
            "ตั้งค่าระบบความปลอดภัย (SSL Certification) และความเร็วเว็บขั้นพื้นฐาน"
        ],
        cardTech: ["WordPress", "Portfolio Grid", "WordPress Themes"],
        modalTech: ["WordPress", "Elementor Pro", "Image Gallery Plugin", "PHP"],
        liveLink: "https://www.aquarichpool.com/"
    },
    {
        id: 4,
        category: "wordpress",
        tagBadge: "WordPress Corporate Web",
        name: "Netko Solution",
        img: "assets/projects/netkosolution.webp",
        imgAlt: "Netko Solution Website",
        shortDesc: "เว็บไซต์บริษัทพัฒนาซอฟต์แวร์และวางระบบคลาวด์ 5 หน้า ดีไซน์สะอาดตาสไตล์เทคโนโลยีระดับสากล",
        desc: "เว็บไซต์นำเสนอบริการทางด้านไอทีและระบบคลาวด์แก่ลูกค้าองค์กร พัฒนาโดยเน้นการใช้สัญลักษณ์กราฟิกและไอคอนที่สะอาดตา เพื่ออธิบายบริการด้านเทคนิคให้เข้าใจง่ายขึ้น",
        features: [
            "หน้าแรกพร้อมหน้าบริการย่อยอธิบายขอบเขตระบบ Cloud, Network และ Cyber Security",
            "โครงสร้าง UI เน้นโทนสีฟ้าเข้ม สไตล์โมเดิร์นไอทีระดับมืออาชีพ",
            "หน้าบริการและผลงานที่ผ่านมาที่จัดการง่ายผ่านระบบหลังบ้านของ WordPress",
            "การทำหน้าเว็บบนระบบที่เป็นมิตรต่อ SEO เพื่อการหาลูกค้าทางออนไลน์"
        ],
        cardTech: ["WordPress", "Tech Corporate", "Modern Grid"],
        modalTech: ["WordPress Custom CSS", "Advanced Custom Fields", "PHP", "Sass"],
        liveLink: "https://netkosolution.com/"
    },
    {
        id: 5,
        category: "wordpress",
        tagBadge: "WordPress Corporate Web",
        name: "E-Chan Foods",
        img: "assets/projects/echanfoods.webp",
        imgAlt: "E-Chan Foods Website",
        shortDesc: "เว็บไซต์บริษัทนำเข้าและจัดจำหน่ายวัตถุดิบอาหารระดับพรีเมียม จัดหมวดหมู่สินค้าดูง่ายและน่าเชื่อถือ",
        desc: "เว็บไซต์บริษัทนำเข้าวัตถุดิบและผลิตภัณฑ์อาหารชั้นนำ ออกแบบมาเพื่อนำเสนอแบรนด์และหมวดหมู่ผลิตภัณฑ์แก่คู่ค้าร้านอาหารและโรงแรมต่างๆ ทั่วประเทศ",
        features: [
            "สร้างโครงสร้างแค็ตตาล็อกสินค้าแบบไม่มีระบบตะกร้าเพื่อเน้นนำเสนอข้อมูลเชิงลึกก่อนติดต่อสอบถาม",
            "จัดวาง Layout หน้าบริการจัดส่งอาหารและการควบคุมอุณหภูมิความสดใหม่ของวัตถุดิบ",
            "ดีไซน์โทนสีที่กระตุ้นความน่ารับประทานและภาพประกอบความสดใหม่ของอาหาร",
            "ความเร็วเว็บดีเยี่ยมเพื่อส่งเสริมภาพลักษณ์แบรนด์ชั้นนำ"
        ],
        cardTech: ["WordPress", "Food Catalog", "Clean Design"],
        modalTech: ["WordPress", "Elementor Custom Blocks", "Custom CPT", "PHP"],
        liveLink: "https://echanfoods.com/"
    },
    {
        id: 6,
        category: "wordpress",
        tagBadge: "WordPress Corporate Web",
        name: "Siam Hose",
        img: "assets/projects/siamhose.webp",
        imgAlt: "Siam Hose Website",
        shortDesc: "เว็บไซต์บริษัทจัดจำหน่ายท่อยางและข้อต่ออุตสาหกรรม การแยกประเภทสินค้าละเอียด ชัดเจน",
        desc: "เว็บไซต์นำเสนอผลิตภัณฑ์ประเภทท่อยาง ข้อต่อ และวาล์วสำหรับงานระบบอุตสาหกรรม โดดเด่นด้วยการจัดวางโครงสร้างสารบัญสินค้าแยกเป็นหมวดหมู่ย่อยหลายระดับเพื่อความสะดวกในการเข้าถึงข้อมูลสเปกสินค้า",
        features: [
            "จัดวางโครงสร้างเว็บไซต์บริษัท 5 หน้าหลัก พร้อมขยายหมวดหมู่สินค้าละเอียด",
            "แสดงตารางสเปกทางเทคนิคของท่อยางอุตสาหกรรมในหน้าบริการย่อย",
            "หน้าระบบแผนที่และที่อยู่สำนักงานในการขอใบเสนอราคาที่เป็นระเบียบ",
            "ระบบรองรับการเข้าถึงข้อมูลสินค้าจำนวนมากได้อย่างเสถียร"
        ],
        cardTech: ["WordPress", "Industrial Design", "Spec Tables"],
        modalTech: ["WordPress", "Theme Customization", "TablePress Integration", "PHP"],
        liveLink: "https://www.siamhose.com/"
    },
    {
        id: 7,
        category: "wordpress",
        tagBadge: "WordPress Custom Theme",
        name: "Logodd logo design",
        img: "assets/projects/logodd.webp",
        imgAlt: "Logodd Website",
        shortDesc: "เว็บไซต์บริษัทออกแบบโลโก้และแบรนดิ้งระดับมืออาชีพ ดีไซน์พรีเมียม โชว์พอร์ตงานระดับท็อป",
        desc: "เว็บไซต์สำหรับเอเจนซี่และสตูดิโอออกแบบโลโก้และเอกลักษณ์แบรนด์ พัฒนาขึ้นโดยเน้นการใช้ดีไซน์ที่พรีเมียมเพื่อสะท้อนถึงรสนิยมและความเป็นมืออาชีพของทีมงาน ออกแบบโครงสร้างและจัดวางแกลเลอรีผลงานแบบละเอียดแยกตามประเภทธุรกิจ",
        features: [
            "ออกแบบและพัฒนา Custom Theme ขึ้นเฉพาะตัว ไม่ใช้ธีมสำเร็จรูปทั่วไป",
            "ระบบโชว์เคสผลงานโลโก้แยกตามอุตสาหกรรมพร้อมการทำสไลด์โชว์ผลงานแบบโต้ตอบ",
            "ระบบกรองผลงานอย่างลื่นไหลและหน้านำเสนอบริการแพ็กเกจที่ดูง่าย เข้าใจเร็ว",
            "การทำบทความแนวสาระน่ารู้การออกแบบเพื่อช่วยสร้างทราฟฟิกด้าน SEO"
        ],
        cardTech: ["Custom Theme", "High-End Design", "Portfolio Filters"],
        modalTech: ["WordPress", "ACF Pro", "Vanilla JS", "TailwindCSS", "PHP Web Dev"],
        liveLink: "https://logodd.co.th/"
    },
    {
        id: 8,
        category: "wordpress",
        tagBadge: "WordPress Real Estate Web",
        name: "Mee Property",
        img: "assets/projects/meeproperty.webp",
        imgAlt: "Mee Property Website",
        shortDesc: "เว็บไซต์พอร์ทัลอสังหาริมทรัพย์และค้นหาประกาศฝากซื้อขายที่สมบูรณ์แบบ วางโครงสร้างข้อมูลเฉพาะทางละเอียด",
        desc: "เว็บไซต์รวมอสังหาริมทรัพย์ที่ช่วยให้ผู้ใช้ค้นหา คัดกรอง และดูรายละเอียดประกาศบ้าน คอนโด หรือที่ดินได้อย่างรวดเร็ว โดยมีการวางระบบ Custom Fields เพื่อจัดเก็บข้อมูลสเปกบ้านโดยละเอียด",
        features: [
            "สร้างโครงสร้าง Custom Fields และ CPT สำหรับการบันทึกสเปกประกาศบ้าน คอนโด",
            "ระบบค้นหาแบบละเอียดและระบบจัดแกลเลอรีภาพบ้านแต่ละหลังที่เป็นระเบียบ",
            "จัดวางดีไซน์ที่เน้นรูปภาพบ้านขนาดใหญ่เพื่อจูงใจลูกค้าและมีความน่าเชื่อถือสูง",
            "เชื่อมต่อระบบแผนที่แจ้งจุดพิกัดตำแหน่งอสังหาริมทรัพย์และปุ่มขอคำปรึกษาผ่าน Line"
        ],
        cardTech: ["Custom Fields", "Property Listing", "AJAX Search"],
        modalTech: ["WordPress", "Advanced Custom Fields (ACF)", "PHP", "AJAX API", "Google Maps API"],
        liveLink: "https://meeproperty.co/"
    },
    {
        id: 9,
        category: "wordpress",
        tagBadge: "WordPress Real Estate Web",
        name: "SVLM Property",
        img: "assets/projects/svlmproperty.webp",
        imgAlt: "SVLM Property Website",
        shortDesc: "เว็บไซต์พอร์ตโฟลิโอฝากซื้อ-ขายอสังหาริมทรัพย์ระดับพรีเมียม โครงสร้างระบบสืบค้นข้อมูลที่ทรงพลัง",
        desc: "เว็บไซต์ตัวแทนจำหน่ายอสังหาริมทรัพย์ระดับมืออาชีพ พัฒนาโดยเน้นความหรูหราของแบรนด์และการเข้าถึงข้อมูลง่าย ผ่านระบบการค้นหาและฟิลเตอร์อัจฉริยะที่พัฒนาขึ้นเฉพาะตัว",
        features: [
            "พัฒนาระบบค้นหาอสังหาริมทรัพย์เชิงลึกตามพื้นที่ งบประมาณ และประเภททรัพย์",
            "ระบบเก็บและแยกหมวดหมู่แกลเลอรีรูปภาพบ้านและคอนโดแบบสไลด์ขนาดใหญ่",
            "หน้าโปรไฟล์ผู้ประกาศขายเพื่อเพิ่มความน่าเชื่อถือและการติดต่อกลับที่สะดวกรวดเร็ว",
            "การตั้งค่าระบบความปลอดภัยและความเร็วในการแสดงผลของรูปภาพจำนวนมาก"
        ],
        cardTech: ["Property Portal", "Custom Filter", "Figma to WordPress"],
        modalTech: ["WordPress Custom Developer", "PHP", "JavaScript / AJAX", "ACF Pro", "Bootstrap"],
        liveLink: "https://property.svlm.co.th/"
    },
    {
        id: 10,
        category: "wordpress",
        tagBadge: "WordPress Custom Web",
        name: "MFC Wellness Center",
        img: "assets/projects/mfcwellnesscenter.webp",
        imgAlt: "MFC Wellness Center Website",
        shortDesc: "เว็บไซต์ศูนย์ดูแลสุขภาพและการแพทย์แบบองค์รวม ดีไซน์พรีเมียม สื่อสารความน่าเชื่อถือทางวิทยาศาสตร์การแพทย์",
        desc: "เว็บไซต์นำเสนอข้อมูลคลินิกและศูนย์ดูแลสุขภาพทางการแพทย์ระดับแนวหน้า ออกแบบโดยใช้ภาพลักษณ์ที่พรีเมียม สะอาดตา น่าเชื่อถือ นำเสนอบริการตรวจสุขภาพ แนะนำแพ็กเกจรักษา และบทความแพทย์",
        features: [
            "สร้างหน้ารายละเอียดบริการทางการแพทย์แยกย่อย และระบบตารางแนะนำโปรแกรมตรวจสุขภาพ",
            "ระบบแสดงโปรไฟล์ทีมแพทย์ผู้เชี่ยวชาญพร้อมใบรับรองประวัติทางวิชาการ",
            "หน้าคลังความรู้บทความสุขภาพที่รองรับการพิมพ์บทความต่อเนื่องของคลินิก",
            "เชื่อมต่อพิกัดคลินิกและระบบจองตารางเวลาจองนัดหมายปรึกษาเบื้องต้น"
        ],
        cardTech: ["Medical Design", "Wellness Program Table", "Doctor Profiles"],
        modalTech: ["WordPress Customizer", "PHP OOP", "ACF Pro", "SEO Pro", "Sass"],
        liveLink: "https://mfcwellnesscenter.com/"
    },
    {
        id: 11,
        category: "wordpress",
        tagBadge: "WordPress Custom Web",
        name: "Panda Studio",
        img: "assets/projects/pandastudio.webp",
        imgAlt: "Panda Studio Website",
        shortDesc: "เว็บไซต์บริษัทโปรดักชันครีเอทีฟและจัดทำสื่อมีเดียครบวงจร แสดงพอร์ตงานวิดีโอคุณภาพสูงที่รวดเร็ว",
        desc: "เว็บไซต์สำหรับเอเจนซี่และสตูดิโอผลิตสื่อมัลติมีเดีย ออกแบบด้วยแนวคิดมินิมอลแต่ทรงพลังเพื่อเน้นโชว์งานโปรดักชัน งานถ่ายภาพ และงานโฆษณาแบบวิดีโอขนาดใหญ่บนหน้าเว็บได้อย่างสมูท",
        features: [
            "ระบบโหลดวิดีโอมาโชว์บนหน้าเว็บแบบลดการใช้ทรัพยากรเพื่อให้เว็บโหลดหน้าเร็ว",
            "สร้างแกลเลอรีแสดงพอร์ตงานจัดระบบแบบ Grid แยกตามประเภท มีเดียภาพและวิดีโอ",
            "ดีไซน์โทนสีเรียบหรูดูเป็นศิลปะ สอดคล้องกับภาพลักษณ์ของสตูดิโอความคิดสร้างสรรค์",
            "ปรับตั้งค่าความเร็วเว็บและ SEO สำหรับการหาลูกค้าเอเจนซี่โฆษณา"
        ],
        cardTech: ["Creative Media Portfolio", "Video Layouts", "Sleek Aesthetics"],
        modalTech: ["WordPress Custom Theme", "ACF Blocks", "PHP", "Lazyload Video Script", "TailwindCSS"],
        liveLink: "https://pandastudio.co.th/"
    },
    {
        id: 12,
        category: "wordpress",
        tagBadge: "WordPress Marketplace",
        name: "Adhub Marketplace",
        img: "assets/projects/adhubmarketplace.webp",
        imgAlt: "Adhub Marketplace Website",
        shortDesc: "ระบบมาร์เก็ตเพลสแหล่งรวมพื้นที่และสื่อโฆษณาครบวงจร มีหน้ารายชื่อ การจอง และการแสดงผลข้อมูลแบบไดนามิก",
        desc: "แพลตฟอร์มสื่อโฆษณาออนไลน์และมาร์เก็ตเพลสที่ช่วยให้ผู้ลงโฆษณาและเจ้าของพื้นที่สื่อสามารถซื้อขายพื้นที่กันได้ง่าย พัฒนาบนพื้นฐานของ WordPress Custom Development เพื่อรองรับการจัดการข้อมูลจำนวนมาก",
        features: [
            "พัฒนาระบบจัดหมวดหมู่และแสดงรายการพื้นที่โฆษณาแบบละเอียดแยกตามทำเลและประเภทสื่อ",
            "ระบบกรองและสืบค้นข้อมูลที่รวดเร็วเพื่อความสะดวกของเอเจนซี่โฆษณา",
            "เชื่อมต่อฟอร์มส่งข้อมูลและจองพื้นที่โฆษณาเบื้องต้น",
            "การตั้งค่าระบบความปลอดภัยและการจัดการสิทธิ์ผู้ใช้งานระดับต่างๆ"
        ],
        cardTech: ["WordPress", "Marketplace UI", "Custom Fields"],
        modalTech: ["WordPress", "Advanced Custom Fields (ACF)", "Custom Taxonomy", "PHP", "AJAX"],
        liveLink: "https://adhubmarketplace.com/"
    },
    {
        id: 13,
        category: "wordpress",
        tagBadge: "WordPress Corporate Web",
        name: "Mahaheng Karnchang",
        img: "assets/projects/mahahengkarnchang.webp",
        imgAlt: "Mahaheng Karnchang Website",
        shortDesc: "เว็บไซต์บริษัทผู้ให้บริการด้านงานออกแบบโครงสร้าง งานเหล็ก และการก่อสร้างครบวงจร โชว์ภาพงานจริง",
        desc: "เว็บไซต์บริษัทมหาเฮงการช่างเพื่อโปรโมทบริการรับเหมาก่อสร้าง ออกแบบดีไซน์ให้ดูน่าเชื่อถือ มั่นคง และแสดงรูปภาพสไลด์ของหน้างานก่อสร้างจริงเพื่อเพิ่มความมั่นใจให้ผู้จ้างงาน",
        features: [
            "ระบบพอร์ตโฟลิโอรูปภาพโครงการก่อสร้างที่แยกหมวดหมู่ตามประเภทงาน (โครงหลังคา, อาคาร, โรงงาน)",
            "แกลเลอรีภาพโชว์เคสงานโครงสร้างเหล็กคุณภาพสูงที่ขยายดูรายละเอียดได้ชัดเจน",
            "แบบฟอร์มขอประเมินราคาค่าก่อสร้างเบื้องต้นและปุ่มติดต่อผ่านแอปพลิเคชันแชท Line",
            "ดีไซน์เป็นมิตรกับผู้ใช้งานบนมือถือเพื่อรองรับลูกค้าทั่วไปและจัดทำระบบ SEO"
        ],
        cardTech: ["WordPress", "Construction Portfolio", "SEO Setup"],
        modalTech: ["WordPress", "Elementor Page Builder", "Responsive Grid", "PHP", "Contact Form"],
        liveLink: "https://mahahengkarnchang.com/"
    },
    {
        id: 14,
        category: "wordpress",
        tagBadge: "WordPress Corporate Web",
        name: "Max MEP",
        img: "assets/projects/maxmep.webp",
        imgAlt: "Max MEP Website",
        shortDesc: "เว็บไซต์บริษัทวิศวกรรมระบบประกอบอาคาร (MEP Engineering) ดีไซน์น่าเชื่อถือและโครงสร้างข้อมูลชัดเจน",
        desc: "เว็บไซต์องค์กรสำหรับบริษัทวิศวกรรมระบบประกอบอาคาร (Mechanical, Electrical, Plumbing) พัฒนาโครงสร้างข้อมูลบริการเพื่อนำเสนองานติดตั้งและบริการวิเคราะห์ระบบอาคารแก่ลูกค้ากลุ่มสถาปนิกและผู้รับเหมา",
        features: [
            "จัดโครงสร้างข้อมูล 5 หน้าหลัก อธิบายความเชี่ยวชาญด้านงานระบบวิศวกรรมอาคารแต่ละประเภท",
            "หน้าแสดงประวัติผลงานวิศวกรรมระบบสำหรับโรงงานอุตสาหกรรมและโครงการขนาดใหญ่",
            "การออกแบบสไตล์เทคนิคอลที่น่าเชื่อถือ สะท้อนความเป็นมืออาชีพของวิศวกร",
            "ตั้งค่าระบบแคชและ Optimize โค้ดเพื่อให้หน้าเว็บประเมินผลได้รวดเร็ว"
        ],
        cardTech: ["WordPress", "Engineering Web", "Product Services"],
        modalTech: ["WordPress", "Custom Blocks", "PHP", "Yoast SEO", "Performance Cache"],
        liveLink: "https://www.maxmep.co.th/"
    },
    {
        id: 15,
        category: "wordpress",
        tagBadge: "WordPress Corporate Web",
        name: "OOS Progression",
        img: "assets/projects/oos-progression.webp",
        imgAlt: "OOS Progression Website",
        shortDesc: "เว็บไซต์บริษัทให้บริการทางอุตสาหกรรมและการพัฒนาโรงงานอุตสาหกรรม ดีไซน์สะอาดตาสไตล์เทคโนโลยี",
        desc: "เว็บไซต์นำเสนอบริการทางด้านการจัดการและพัฒนาโรงงานอุตสาหกรรม ออกแบบโดยยึดความคลีน มินิมอล มีสารบัญบริการและมาตรฐานการรับรองด้านความปลอดภัยอย่างครบถ้วน",
        features: [
            "สร้างหน้าแสดงข้อมูลบริการให้คำปรึกษาด้านวิศวกรรมโรงงานและระบบการผลิตอัตโนมัติ",
            "ระบบอัปโหลดและแสดงผลใบรับรองมาตรฐานความปลอดภัยและคุณภาพอุตสาหกรรม",
            "หน้าประวัติบริษัทและทีมบริหารที่จัดหมวดหมู่สวยงามเป็นทางการ",
            "ตั้งค่าการแสดงผลที่ยืดหยุ่นและรวดเร็วสำหรับผู้ใช้ผ่านทุกขนาดหน้าจอ"
        ],
        cardTech: ["WordPress", "Industrial Services", "Clean Layout"],
        modalTech: ["WordPress", "ACF Integration", "PHP", "Sass", "Responsive Design"],
        liveLink: "https://www.oos-progression.co.th/"
    },
    {
        id: 16,
        category: "wordpress",
        tagBadge: "WordPress Real Estate Web",
        name: "PS Land 2569",
        img: "assets/projects/psland2569.webp",
        imgAlt: "PS Land 2569 Website",
        shortDesc: "เว็บไซต์โครงการจัดสรรและซื้อขายที่ดินพร้อมแสดงข้อมูลทำเลเด่น ระบบนำเสนอแผนที่และแปลงที่ดินเข้าใจง่าย",
        desc: "เว็บไซต์ศูนย์รวมข้อมูลซื้อขายที่ดินและโครงการจัดสรร ออกแบบเพื่อให้ผู้สนใจซื้อที่ดินเข้าถึงข้อมูลทำเล แผนที่พิกัด และตารางขนาดแปลงที่ดินแต่ละแปลงได้อย่างชัดเจน เข้าใจเร็ว",
        features: [
            "ระบบแสดงรายละเอียดที่ดินแยกตามแปลงพร้อมข้อมูลเนื้อที่ทำเลและราคาประเมิน",
            "เชื่อมต่อแผนที่ Google Maps แสดงจุดพิกัดตำแหน่งที่ตั้งของแปลงที่ดินอย่างแม่นยำ",
            "การดีไซน์โทนสีและภาพถ่ายมุมสูงของที่ดินที่ช่วยกระตุ้นความน่าเชื่อถือและการจอง",
            "ระบบฟอร์มนัดหมายวันเวลาเข้าชมสถานที่จริงสำหรับลูกค้าส่งตรงเข้าอีเมลแอดมิน"
        ],
        cardTech: ["Land Listing", "Map Integration", "Lead Forms"],
        modalTech: ["WordPress", "ACF Blocks", "PHP", "Google Maps Embed", "Contact Form 7"],
        liveLink: "https://psland2569.com/"
    },
    {
        id: 17,
        category: "wordpress",
        tagBadge: "WordPress Corporate Web",
        name: "Turbo Kai",
        img: "assets/projects/turbokai.webp",
        imgAlt: "Turbo Kai Website",
        shortDesc: "เว็บไซต์ร้านค้าและบริษัทจำหน่ายชุดเทอร์โบและซ่อมบำรุงรถยนต์ โชว์สินค้าและแกลเลอรีผลงานซ่อมบำรุง",
        desc: "เว็บไซต์สำหรับศูนย์ซ่อมบำรุงและจัดจำหน่ายอุปกรณ์เทอร์โบรถยนต์ ดีไซน์สไตล์สปอร์ตโฉบเฉี่ยว โชว์แค็ตตาล็อกสินค้าและแกลเลอรีภาพการทำงานของช่างในช็อปเพื่อสร้างความน่าเชื่อถือ",
        features: [
            "จัดทำหน้าแค็ตตาล็อกแนะนำสินค้าชุดเทอร์โบแยกหมวดหมู่ตามยี่ห้อและรุ่นรถยนต์",
            "แกลเลอรีภาพงานติดตั้งเทอร์โบจริงและงานโมดิฟายรถยนต์ของลูกค้า",
            "ติดตั้งระบบขอใบเสนอราคาสินค้าและการเชื่อมต่อไปยังช่องทางโซเชียลแอปพลิเคชันหลัก",
            "ปรับตั้งค่าความเร็วเว็บเพื่อให้โหลดรูปภาพและเนื้อหาได้อย่างรวดเร็วไม่สะดุด"
        ],
        cardTech: ["WordPress", "Automotive Catalog", "Sporty Design"],
        modalTech: ["WordPress", "Elementor Builder", "PHP", "Performance Cache", "SEO Ready"],
        liveLink: "http://www.turbokai.com/"
    },
    {
        id: 18,
        category: "wordpress",
        tagBadge: "WordPress Custom Web",
        name: "Ativa Pharmaceuticals",
        img: "assets/projects/ativapharmaceuticals.webp",
        imgAlt: "Ativa Pharmaceuticals Website",
        shortDesc: "เว็บไซต์บริษัทนำเข้าและจัดจำหน่ายเวชภัณฑ์และเภสัชกรรม ดีไซน์ระดับสากลและข้อมูลทางการแพทย์ที่ถูกต้อง",
        desc: "เว็บไซต์บริษัทนำเข้ายารักษาโรคและผลิตภัณฑ์เภสัชกรรม ออกแบบระบบข้อมูลสินค้าให้ตรงตามข้อบังคับและมาตรฐานทางด้านการแพทย์ โครงสร้างแบบพรีเมียม สื่อสารความน่าเชื่อถือระดับสากล",
        features: [
            "การจัดหมวดหมู่กลุ่มยาและผลิตภัณฑ์เวชภัณฑ์พร้อมรายละเอียดทางเภสัชกรรม",
            "หน้าแสดงประวัติการรับรองมาตรฐานสากล (เช่น GMP, ISO) ของบริษัท",
            "ระบบติดต่อประสานงานสำหรับโรงพยาบาลและร้านขายยาทั่วประเทศ",
            "ความเข้ากันได้และการโหลดที่ไวสำหรับการค้นหาและแสดงผลที่ปลอดภัย"
        ],
        cardTech: ["Pharmaceutical Web", "Certificates Showcase", "Medical Standards"],
        modalTech: ["WordPress Customizer", "PHP OOP", "ACF Pro", "SEO Pro", "Sass"],
        liveLink: "https://www.ativapharmaceuticals.com/"
    }
];
