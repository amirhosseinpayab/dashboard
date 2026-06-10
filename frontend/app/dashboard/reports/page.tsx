import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">گزارشات</h1>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-muted-foreground">درآمد ماهانه</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-3xl font-bold">۱۲۵٬۰۰۰٬۰۰۰ تومان</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-muted-foreground">سفارشات</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-3xl font-bold">۴۳۲</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-muted-foreground">رشد فروش</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-3xl font-bold text-green-600">۲۴٪+</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>پرفروش‌ترین محصولات</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>لپتاپ</span>
                <span>۳۴۵ فروش</span>
              </div>

              <div className="flex justify-between">
                <span>ماوس</span>
                <span>۲۲۱ فروش</span>
              </div>

              <div className="flex justify-between">
                <span>کیبورد</span>
                <span>۱۶۴ فروش</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="flex-1">
          <CardHeader>
            <CardTitle>فعالیت‌های اخیر</CardTitle>
          </CardHeader>

          <CardContent>
            <div className="space-y-3">
              <p>✅ محصول جدید اضافه شد</p>
              <p>📦 سفارش شماره ۱۰۳ ثبت شد</p>
              <p>📈 گزارش فروش به‌روزرسانی شد</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
