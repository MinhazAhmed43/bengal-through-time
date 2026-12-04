// প্রামাণিক ঐতিহাসিক ও প্রত্নতাত্ত্বিক উৎসসমূহ (Phase 4 Shared Source Registry)
export const HISTORICAL_SOURCES = {
  banglapedia: {
    id: "banglapedia",
    title: "Banglapedia: National Encyclopedia of Bangladesh",
    publisher: "Asiatic Society of Bangladesh",
    reliability: "Strongly documented",
  },
  eaton_1993: {
    id: "eaton_1993",
    title: "The Rise of Islam and the Bengal Frontier, 1204–1760",
    author: "Richard M. Eaton",
    publisher: "University of California Press (1993)",
    reliability: "Strongly documented",
  },
  majumdar_1943: {
    id: "majumdar_1943",
    title: "The History of Bengal, Vol. I (Hindu Period)",
    author: "R. C. Majumdar (Ed.)",
    publisher: "University of Dacca (1943)",
    reliability: "Strongly documented",
  },
  sarkar_1948: {
    id: "sarkar_1948",
    title: "The History of Bengal, Vol. II (Muslim Period, 1200–1757)",
    author: "Jadunath Sarkar (Ed.)",
    publisher: "University of Dacca (1948)",
    reliability: "Strongly documented",
  },
  prakash_1985: {
    id: "prakash_1985",
    title: "The Dutch East India Company and the Economy of Bengal, 1630–1720",
    author: "Om Prakash",
    publisher: "Princeton University Press (1985)",
    reliability: "Strongly documented",
  },
  chaudhury_1995: {
    id: "chaudhury_1995",
    title: "From Prosperity to Decline: Eighteenth Century Bengal",
    author: "Sushil Chaudhury",
    publisher: "Manohar Publishers (1995)",
    reliability: "Strongly documented",
  },
  asi_tamluk: {
    id: "asi_tamluk",
    title: "Excavations at Tamluk (Tamralipta) — Indian Archaeology: A Review",
    publisher: "Archaeological Survey of India (ASI)",
    reliability: "Strongly documented",
  },
  karim_1964: {
    id: "karim_1964",
    title: "Dacca: The Mughal Capital",
    author: "Abdul Karim",
    publisher: "Asiatic Society of Pakistan (1964)",
    reliability: "Strongly documented",
  },
  campos_1919: {
    id: "campos_1919",
    title: "History of the Portuguese in Bengal",
    author: "J. J. A. Campos",
    publisher: "Butterworth & Co. (1919)",
    reliability: "Supported by multiple sources",
  },
  liberation_archive: {
    id: "liberation_archive",
    title: "Documents of the Bangladesh Liberation War (1971)",
    publisher: "Ministry of Information, Government of Bangladesh",
    reliability: "Strongly documented",
  },
};

export function getSourcesByIds(ids = []) {
  return ids.map((id) => HISTORICAL_SOURCES[id]).filter(Boolean);
}