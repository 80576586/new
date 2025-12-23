// 眼科术语数据
const eyeTerms = [
    // 解剖结构
    { english: "Cornea", chinese: "角膜", category: "解剖结构", abbreviation: "" },
    { english: "Sclera", chinese: "巩膜", category: "解剖结构", abbreviation: "" },
    { english: "Iris", chinese: "虹膜", category: "解剖结构", abbreviation: "" },
    { english: "Lens", chinese: "晶状体", category: "解剖结构", abbreviation: "" },
    { english: "Vitreous Body", chinese: "玻璃体", category: "解剖结构", abbreviation: "" },
    { english: "Retina", chinese: "视网膜", category: "解剖结构", abbreviation: "" },
    { english: "Optic Nerve", chinese: "视神经", category: "解剖结构", abbreviation: "" },
    { english: "Macula Lutea", chinese: "黄斑", category: "解剖结构", abbreviation: "" },
    { english: "Palpebral Margin", chinese: "睑缘", category: "解剖结构", abbreviation: "" },
    { english: "Lacrimal Sac", chinese: "泪囊", category: "解剖结构", abbreviation: "" },
    { english: "Extraocular Muscles", chinese: "眼外肌", category: "解剖结构", abbreviation: "" },
    { english: "Choroid", chinese: "脉络膜", category: "解剖结构", abbreviation: "" },

    // 检查与测试
    { english: "Visual Acuity", chinese: "视力", category: "检查测试", abbreviation: "" },
    { english: "Visual Field", chinese: "视野", category: "检查测试", abbreviation: "" },
    { english: "Intraocular Pressure, IOP", chinese: "眼压", category: "检查测试", abbreviation: "IOP" },
    { english: "Refraction", chinese: "屈光", category: "检查测试", abbreviation: "" },
    { english: "Slitlamp Microscopy", chinese: "裂隙灯显微镜检查", category: "检查测试", abbreviation: "" },
    { english: "Fundus Fluorescein Angiography, FFA", chinese: "眼底荧光血管造影", category: "检查测试", abbreviation: "FFA" },
    { english: "Optical Coherence Tomography, OCT", chinese: "光学相干断层扫描", category: "检查测试", abbreviation: "OCT" },
    { english: "Tonometer", chinese: "眼压计", category: "检查测试", abbreviation: "" },
    { english: "Optometry", chinese: "验光", category: "检查测试", abbreviation: "" },
    { english: "Gonioscopy", chinese: "房角镜检查", category: "检查测试", abbreviation: "" },
    
    // 症状与体征
    { english: "Astigmatism", chinese: "散光", category: "症状体征", abbreviation: "" },
    { english: "Diplopia", chinese: "复视", category: "症状体征", abbreviation: "" },
    { english: "Epiphora", chinese: "溢泪", category: "症状体征", abbreviation: "" },
    { english: "Dry Eye Disease, DED", chinese: "干眼症", category: "症状体征", abbreviation: "DED" },
    { english: "Dark Adaptation", chinese: "暗适应", category: "症状体征", abbreviation: "" },
    { english: "Mydriasis", chinese: "散瞳", category: "症状体征", abbreviation: "" },
    { english: "Miosis", chinese: "缩瞳", category: "症状体征", abbreviation: "" },
    
    // 眼睑疾病
    { english: "Blepharitis", chinese: "睑缘炎", category: "眼睑疾病", abbreviation: "" },
    { english: "Hordeolum", chinese: "睑腺炎", category: "眼睑疾病", abbreviation: "" },
    { english: "Chalazion", chinese: "睑板腺囊肿", category: "眼睑疾病", abbreviation: "" },
    { english: "Entropion", chinese: "睑内翻", category: "眼睑疾病", abbreviation: "" },
    { english: "Ectropion", chinese: "睑外翻", category: "眼睑疾病", abbreviation: "" },
    { english: "Ptosis", chinese: "上睑下垂", category: "眼睑疾病", abbreviation: "" },
    
    // 泪器疾病
    { english: "Dacryocystitis", chinese: "泪囊炎", category: "泪器疾病", abbreviation: "" },
    { english: "Canaliculitis", chinese: "泪小管炎", category: "泪器疾病", abbreviation: "" },
    { english: "Lacrimal Passage Obstruction", chinese: "泪道阻塞", category: "泪器疾病", abbreviation: "" },
    
    // 结膜疾病
    { english: "Conjunctivitis", chinese: "结膜炎", category: "结膜疾病", abbreviation: "" },
    { english: "Bacterial Conjunctivitis", chinese: "细菌性结膜炎", category: "结膜疾病", abbreviation: "" },
    { english: "Viral Conjunctivitis", chinese: "病毒性结膜炎", category: "结膜疾病", abbreviation: "" },
    { english: "Allergic Conjunctivitis", chinese: "过敏性结膜炎", category: "结膜疾病", abbreviation: "" },
    { english: "Trachoma", chinese: "沙眼", category: "结膜疾病", abbreviation: "" },
    { english: "Pterygium", chinese: "翼状胬肉", category: "结膜疾病", abbreviation: "" },
    { english: "Pinguecula", chinese: "睑裂斑", category: "结膜疾病", abbreviation: "" },
    
    // 角膜疾病
    { english: "Keratitis", chinese: "角膜炎", category: "角膜疾病", abbreviation: "" },
    { english: "Bacterial Keratitis", chinese: "细菌性角膜炎", category: "角膜疾病", abbreviation: "" },
    { english: "Fungal Keratitis", chinese: "真菌性角膜炎", category: "角膜疾病", abbreviation: "" },
    { english: "Viral Keratitis", chinese: "病毒性角膜炎", category: "角膜疾病", abbreviation: "" },
    { english: "Corneal Ulcer", chinese: "角膜溃疡", category: "角膜疾病", abbreviation: "" },
    { english: "Interstitial Keratitis", chinese: "角膜基质炎", category: "角膜疾病", abbreviation: "" },
    { english: "Limbal Stem Cell Deficiency", chinese: "角膜缘干细胞缺乏症", category: "角膜疾病", abbreviation: "" },
    
    // 巩膜疾病
    { english: "Episcleritis", chinese: "表层巩膜炎", category: "巩膜疾病", abbreviation: "" },
    { english: "Scleritis", chinese: "巩膜炎", category: "巩膜疾病", abbreviation: "" },
    { english: "Scleral Staphyloma", chinese: "巩膜葡萄肿", category: "巩膜疾病", abbreviation: "" },
    
    // 葡萄膜炎
    { english: "Uveitis", chinese: "葡萄膜炎", category: "葡萄膜炎", abbreviation: "" },
    { english: "Anterior Uveitis", chinese: "前葡萄膜炎", category: "葡萄膜炎", abbreviation: "" },
    { english: "Intermediate Uveitis", chinese: "中间葡萄膜炎", category: "葡萄膜炎", abbreviation: "" },
    { english: "Posterior Uveitis", chinese: "后葡萄膜炎", category: "葡萄膜炎", abbreviation: "" },
    { english: "Panuveitis", chinese: "全葡萄膜炎", category: "葡萄膜炎", abbreviation: "" },
    { english: "Sympathetic Ophthalmia", chinese: "交感性眼炎", category: "葡萄膜炎", abbreviation: "" },
    { english: "Choroiditis", chinese: "脉络膜炎", category: "葡萄膜炎", abbreviation: "" },
    
    // 白内障
    { english: "Cataract", chinese: "白内障", category: "白内障", abbreviation: "" },
    { english: "Agerelated Cataract", chinese: "年龄相关性白内障", category: "白内障", abbreviation: "" },
    { english: "Congenital Cataract", chinese: "先天性白内障", category: "白内障", abbreviation: "" },
    { english: "Traumatic Cataract", chinese: "外伤性白内障", category: "白内障", abbreviation: "" },
    { english: "Complicated Cataract", chinese: "并发性白内障", category: "白内障", abbreviation: "" },
    
    // 青光眼
    { english: "Glaucoma", chinese: "青光眼", category: "青光眼", abbreviation: "" },
    { english: "Primary Angleclosure Glaucoma, PACG", chinese: "原发性闭角型青光眼", category: "青光眼", abbreviation: "PACG" },
    { english: "Primary Openangle Glaucoma, POAG", chinese: "原发性开角型青光眼", category: "青光眼", abbreviation: "POAG" },
    { english: "Secondary Glaucoma", chinese: "继发性青光眼", category: "青光眼", abbreviation: "" },
    { english: "Congenital Glaucoma", chinese: "先天性青光眼", category: "青光眼", abbreviation: "" },
    { english: "Ocular Hypertension", chinese: "高眼压症", category: "青光眼", abbreviation: "" },
    
    // 玻璃体疾病
    { english: "Vitreous Liquefaction", chinese: "玻璃体液化", category: "玻璃体疾病", abbreviation: "" },
    { english: "Posterior Vitreous Detachment, PVD", chinese: "玻璃体后脱离", category: "玻璃体疾病", abbreviation: "PVD" },
    { english: "Vitreous Hemorrhage", chinese: "玻璃体积血", category: "玻璃体疾病", abbreviation: "" },
    
    // 视网膜疾病
    { english: "Retinal Detachment, RD", chinese: "视网膜脱离", category: "视网膜疾病", abbreviation: "RD" },
    { english: "Rhegmatogenous Retinal Detachment, RRD", chinese: "孔源性视网膜脱离", category: "视网膜疾病", abbreviation: "RRD" },
    { english: "Agerelated Macular Degeneration, AMD", chinese: "年龄相关性黄斑变性", category: "视网膜疾病", abbreviation: "AMD" },
    { english: "Diabetic Retinopathy, DR", chinese: "糖尿病视网膜病变", category: "视网膜疾病", abbreviation: "DR" },
    { english: "Retinal Vein Occlusion, RVO", chinese: "视网膜静脉阻塞", category: "视网膜疾病", abbreviation: "RVO" },
    { english: "Retinal Artery Occlusion, RAO", chinese: "视网膜动脉阻塞", category: "视网膜疾病", abbreviation: "RAO" },
    { english: "Central Serous Chorioretinopathy, CSC", chinese: "中心性浆液性脉络膜视网膜病变", category: "视网膜疾病", abbreviation: "CSC" },
    { english: "Retinitis Pigmentosa, RP", chinese: "视网膜色素变性", category: "视网膜疾病", abbreviation: "RP" },
    
    // 视神经疾病
    { english: "Optic Neuritis", chinese: "视神经炎", category: "视神经疾病", abbreviation: "" },
    { english: "Ischemic Optic Neuropathy", chinese: "缺血性视神经病变", category: "视神经疾病", abbreviation: "" },
    { english: "Optic Atrophy", chinese: "视神经萎缩", category: "视神经疾病", abbreviation: "" },
    { english: "Papilledema", chinese: "视盘水肿", category: "视神经疾病", abbreviation: "" },
    
    // 屈光与斜视
    { english: "Refractive Error", chinese: "屈光不正", category: "屈光斜视", abbreviation: "" },
    { english: "Myopia", chinese: "近视", category: "屈光斜视", abbreviation: "" },
    { english: "Hyperopia", chinese: "远视", category: "屈光斜视", abbreviation: "" },
    { english: "Anisometropia", chinese: "屈光参差", category: "屈光斜视", abbreviation: "" },
    { english: "Strabismus", chinese: "斜视", category: "屈光斜视", abbreviation: "" },
    { english: "Comitant Strabismus", chinese: "共同性斜视", category: "屈光斜视", abbreviation: "" },
    { english: "Incomitant Strabismus", chinese: "非共同性斜视", category: "屈光斜视", abbreviation: "" },
    { english: "Amblyopia", chinese: "弱视", category: "屈光斜视", abbreviation: "" },
    { english: "Orthokeratology Lens", chinese: "角膜塑形镜", category: "屈光斜视", abbreviation: "" },
    
    // 眼外伤
    { english: "Blunt Ocular Trauma", chinese: "眼球钝挫伤", category: "眼外伤", abbreviation: "" },
    { english: "Ocular Penetrating Injury", chinese: "眼球穿通伤", category: "眼外伤", abbreviation: "" },
    { english: "Intraocular Foreign Body", chinese: "眼内异物", category: "眼外伤", abbreviation: "" },
    { english: "Chemical Ocular Burn", chinese: "化学性眼烧伤", category: "眼外伤", abbreviation: "" },
    { english: "Electric Ophthalmia", chinese: "电光性眼炎", category: "眼外伤", abbreviation: "" },
    
    // 手术与治疗
    { english: "Keratoplasty", chinese: "角膜移植术", category: "手术治疗", abbreviation: "" },
    { english: "Phacoemulsification", chinese: "白内障超声乳化术", category: "手术治疗", abbreviation: "" },
    { english: "Laser Photocoagulation", chinese: "激光光凝术", category: "手术治疗", abbreviation: "" },
    { english: "Vitrectomy", chinese: "玻璃体切割术", category: "手术治疗", abbreviation: "" },
    { english: "Intraocular Lens Implantation", chinese: "人工晶状体植入术", category: "手术治疗", abbreviation: "" },
    { english: "Laser Peripheral Iridoplasty", chinese: "激光虹膜周边成形术", category: "手术治疗", abbreviation: "" }
];

// 获取所有分类
const categories = [...new Set(eyeTerms.map(term => term.category))];