import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ReportData, Visual, TableInstituteDataItem } from "@/types/chart";
import { formatKRWShort, monthsBetween } from "@/lib/utils";

export function TableTopInstitute({ data }: { data: ReportData }) {
  const months = monthsBetween(data.start_date, data.end_date, "label");
  const tableItem = data.pages[0].visuals.find(
    (i: Visual) =>
      i?.chart_type === "table" && i?.title === "Top Institute by Revenue"
  );
  const itemData = tableItem ?? { title: "", description: "", data: [] };
  const tableData = ((itemData.data as TableInstituteDataItem[]) || [])
    .map(({ institute, revenue }) => ({ institute, revenue }))
    .sort((a, b) => b.revenue - a.revenue);

  console.log(data);
  return (
    <Table className="w-md">
      <TableCaption>{`${months[0]} - ${months[months.length - 1]} - ${
        itemData.description
      }`}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[80px]">Institute</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tableData.map((invoice, key) => (
          <TableRow key={key}>
            <TableCell className="font-medium">{invoice.institute}</TableCell>
            <TableCell className="text-right">
              {formatKRWShort(invoice.revenue)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell className="text-right">
            {formatKRWShort(
              tableData.reduce((acc, curr) => acc + curr.revenue, 0)
            )}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
