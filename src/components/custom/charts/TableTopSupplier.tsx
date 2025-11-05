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
import { ReportData, Visual, TableSupplierDataItem } from "@/types/chart";
import { formatKRWShort, monthsBetween } from "@/lib/utils";

export function TableTopSupplier({ data }: { data: ReportData }) {
  const months = monthsBetween(data.start_date, data.end_date, "label");
  const tableItem = data.pages[0].visuals.find(
    (i: Visual) =>
      i?.chart_type === "table" &&
      i?.title === "Top 10 Suppliers with Institute by Outstanding (Unpaid)"
  );
  const itemData = tableItem ?? { title: "", description: "", data: [] };
  const tableData = ((itemData.data as TableSupplierDataItem[]) || [])
    .map(({ supplier, outstanding }) => ({ supplier, outstanding }))
    .sort((a, b) => b.outstanding - a.outstanding);
  return (
    <Table className="w-md">
      <TableCaption>{`${months[0]} - ${months[months.length - 1]} - ${
        itemData.description
      }`}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[80px]">Supplier</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tableData.map((invoice, key) => (
          <TableRow key={key}>
            <TableCell className="font-medium">{invoice.supplier}</TableCell>
            <TableCell className="text-right">
              {formatKRWShort(invoice.outstanding)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell className="text-right">
            {formatKRWShort(
              tableData.reduce((acc, curr) => acc + curr.outstanding, 0)
            )}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
