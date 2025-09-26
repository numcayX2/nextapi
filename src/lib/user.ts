export const USER_NAMES = [
  "Somchai",
  "Oranong",
  "Kitti",
  "Porntip",
  "Wichai",
  "Supaporn",
  "Natthawut",
  "Cholticha",
  "Prawit",
  "Sirintip",
  "Anucha",
  "Wanna",
  "Pavee",
  "Sirin",
  "Phuri",
  "Pimjai",
  "Nawin",
  "Rattana",
  "Jirayu",
  "Kanokwan",
  "Arthit",
  "Benjawan",
  "Chaiwat",
  "Duangjai",
  "Ekkasit",
  "Fah",
  "Gunn",
  "Hathai",
  "Ittipon",
  "Jaruwan",
  "Kamon",
  "Lalana",
  "Montri",
  "Natcha",
  "Orapan",
  "Prayuth",
  "Qriya",
  "Ratchapol",
  "Sasithorn",
  "Teerapong",
  "Usa",
  "Vasana",
  "Worada",
  "Xiang",
  "Yada",
  "Zin",
  "Adisorn",
  "Boonchai",
  "Chanya",
  "Danai",
  "Ekachai",
  "Fonthip",
  "Ganya",
  "Harit",
  "Isara",
  "Jintana",
  "Kanchana",
  "Lawan",
  "Malee",
  "Naree",
  "Oranan",
  "Pimchanok",
  "Rung",
  "Siree",
  "Tanin",
  "Uthai",
  "Vichai",
  "Wipaporn",
  "Yanin",
  "Zahara",
];

export function getUserName(userNo: number): string {
  const idx = (Math.max(1, userNo) - 1) % USER_NAMES.length;
  return USER_NAMES[idx];
}

export function getInitials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "";
  const parts = trimmed.split(/\s+/);
  if (parts.length >= 2) {
    return parts[0].charAt(0) + parts[1].charAt(0);
  }
  return trimmed.charAt(0);
}

