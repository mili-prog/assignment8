export const exportCSV = (transactions) => {

  const headers = [
    "Title",
    "Amount",
    "Type",
    "Category",
    "Date"
  ];

  const escapeCSV = (value) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;

  const rows = transactions.map(t => [
    t.title,
    t.amount,
    t.type,
    t.category,
    t.date
  ]);

  const csv = [
    headers,
    ...rows
  ]
    .map(row => row.map(escapeCSV).join(","))
    .join("\n");

  const blob = new Blob(
    ["\uFEFF" + csv],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "expense-report.csv";

  link.click();

  URL.revokeObjectURL(url);
};