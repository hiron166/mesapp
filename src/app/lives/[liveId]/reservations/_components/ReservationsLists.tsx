import { Fragment } from "react";
import { reservationsColumns } from "./ReservationsColumns";

const ROWS = 36;

// const totalCell =
//   "sticky bottom-0 z-10 border border-gray-300 bg-gray-300 p-1 text-center font-bold";

const totalBase =
  "sticky bottom-0 z-10 border border-gray-300 p-1 text-center font-bold";

const totalLabelCell = `${totalBase} bg-gray-300`; // グレー(合計のラベル)
const totalValueCell = `${totalBase} bg-white`;

type ReservationRow = {
  people: number;
  s: number;
  a: number;
  c: number;
  d: number;
  drink: number;
};

const rows: ReservationRow[] = [
  { people: 2, s: 2, a: 0, c: 0, d: 0, drink: 2 },
  { people: 3, s: 0, a: 2, c: 1, d: 0, drink: 3 },
  { people: 1, s: 0, a: 0, c: 0, d: 1, drink: 1 },
];

const sum = (key: keyof ReservationRow) =>
  rows.reduce((acc, row) => acc + row[key], 0);

const totals = {
  people: sum("people"),
  s: sum("s"),
  a: sum("a"),
  c: sum("c"),
  d: sum("d"),
  drink: sum("drink"),
};

const seatTotal = totals.s + totals.a + totals.c + totals.d + totals.drink;

const totalValues: Record<string, number | string> = {
  人数: totals.people,
  S: totals.s,
  A: totals.a,
  C: totals.c,
  D: totals.d,
  ドリンク: totals.drink,
  席場所: seatTotal,
};

export default function ReservationsLists() {
  return (
    <table className="w-full table-fixed border-collapse">
      <thead>
        <tr>
          {reservationsColumns.map((col) => (
            <th
              key={col.label}
              className={`bg-gray-300 p-1 text-sm ${col.width} sticky top-0 z-10`}
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: ROWS }, (_, i) => (
          <Fragment key={i}>
            <tr>
              {reservationsColumns.map((col) => (
                <td
                  key={col.label}
                  className={`border border-gray-300 p-1 text-center ${col.cellBg}`}
                >
                  {col.label === "No." ? i + 1 : ""}
                </td>
              ))}
            </tr>
            {(i + 1) % 7 === 0 && i + 1 < ROWS && (
              <tr>
                <td
                  colSpan={reservationsColumns.length}
                  className="h-8 bg-gray-300"
                />
              </tr>
            )}
          </Fragment>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={5} className={totalLabelCell}>
            合計
          </td>
          {reservationsColumns.slice(5).map((col) => (
            <td
              key={col.label}
              className={`${totalBase} ${col.cellBg || "bg-white"}`}
            >
              {totalValues[col.label] ?? ""}
            </td>
          ))}
        </tr>
      </tfoot>
    </table>
  );
}
