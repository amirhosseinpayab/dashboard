import SalesChart from "../components/charts/lineChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toPersianNumber } from "@/lib/format";
import MonthlyBar from "../components/charts/monthly-bar";
import YearlySalesChart from '../components/charts/yearly-sales'


export default function DashboardPage() {
  return (
    <div className="w-full space-y-6">
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">
              کل فروش
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{toPersianNumber(450)}</p>
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">
              سفارشات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{toPersianNumber(12400)}</p>
          </CardContent>
        </Card>

        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">
              محصولات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{toPersianNumber(84)}</p>
          </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SalesChart />
         <MonthlyBar />
        
      </div>
    <YearlySalesChart/>
    </div>
  );
}
