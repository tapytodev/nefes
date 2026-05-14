export const scheduleData = {
  eyebrow: "Haftalık Program",
  title: "Sana uyan bir saat var.",
  description: "Dersler 60–75 dakika arasıdır. Yer ayırtmak için WhatsApp'tan ulaşabilirsin.",
  days: [
    {
      day: "Pazartesi",
      classes: [
        { time: "08:00", name: "Hatha Yoga", duration: "60 dk" },
        { time: "19:30", name: "Vinyasa Flow", duration: "75 dk" },
      ],
    },
    {
      day: "Salı",
      classes: [
        { time: "10:00", name: "Hamile Yogası", duration: "60 dk" },
        { time: "20:00", name: "Yin Yoga", duration: "75 dk" },
      ],
    },
    {
      day: "Çarşamba",
      classes: [
        { time: "08:00", name: "Pranayama", duration: "45 dk" },
        { time: "19:30", name: "Vinyasa Flow", duration: "75 dk" },
      ],
    },
    {
      day: "Perşembe",
      classes: [
        { time: "12:00", name: "Mindfulness", duration: "45 dk" },
        { time: "20:00", name: "Yin Yoga", duration: "75 dk" },
      ],
    },
    {
      day: "Cuma",
      classes: [
        { time: "08:00", name: "Hatha Yoga", duration: "60 dk" },
        { time: "19:00", name: "Pranayama Atölyesi", duration: "90 dk" },
      ],
    },
    {
      day: "Cumartesi",
      classes: [
        { time: "10:00", name: "Vinyasa Flow", duration: "75 dk" },
        { time: "12:00", name: "Mindfulness", duration: "60 dk" },
      ],
    },
    {
      day: "Pazar",
      classes: [
        { time: "10:00", name: "Yin Yoga", duration: "75 dk" },
      ],
    },
  ],
} as const;
