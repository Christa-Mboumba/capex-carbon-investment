import csv,sqlite3,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class InvestmentTests(unittest.TestCase):
    def test_sql_totals(self):
        with sqlite3.connect(":memory:") as db:
            db.executescript((ROOT/"schema.sql").read_text(encoding="utf-8"))
            with (ROOT/"data.csv").open(encoding="utf-8",newline="") as f:
                reader=csv.DictReader(f); cols=reader.fieldnames
                db.executemany("INSERT INTO activite ("+",".join(cols)+") VALUES ("+",".join("?" for _ in cols)+")",[[r[c] for c in cols] for r in reader])
            self.assertEqual(db.execute("SELECT COUNT(*) FROM reporting").fetchone()[0],36)
            values=db.execute("SELECT SUM(capex_eur),SUM(economie_eur),SUM(co2_t),SUM(co2_evite_t) FROM reporting").fetchone()
            for a,b in zip(values,(2996444,384727.92,547.279344,280.210523)):
                self.assertAlmostEqual(a,b,places=5)
            self.assertAlmostEqual(values[0]/values[1],7.78847555436,places=7)
