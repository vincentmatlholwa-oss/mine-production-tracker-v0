export const isSameMonth = (dateStr) => {
  const d = new Date(dateStr);
  const now = new Date();
  return d.getMonth() === now.getMonth() &&
         d.getFullYear() === now.getFullYear();
};

export const calculateMTD = (entries) => {
  const filtered = entries.filter(e => isSameMonth(e.date));

  const totals = filtered.reduce((acc, e) => {
    acc.ore += Number(e.ore);
    acc.waste += Number(e.waste);
    acc.grade += Number(e.grade);
    acc.count += 1;
    return acc;
  }, { ore: 0, waste: 0, grade: 0, count: 0 });

  return {
    ore: totals.ore,
    waste: totals.waste,
    total: totals.ore + totals.waste,
    avgGrade: totals.count ? (totals.grade / totals.count) : 0
  };
};

export const calculateProgress = (actual, target) => {
  if (!target) return 0;
  return Math.min((actual / target) * 100, 100);
};