import { DollarSign, ShoppingBag, TrendingUp } from 'lucide-react'
import { Card, CardContent } from '../ui/card'
import { getTotalMoneyOfDay } from '@/lib/actions/ordersAction';

const TodaySales = async() => {
    const data = await getTotalMoneyOfDay();
 return (
    <div className='grid grid-cols-2 gap-4'>
      <Card className="relative overflow-hidden border-none bg-slate-50 dark:bg-slate-900/50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Ventas Hoy</p>
              <h3 className="text-3xl font-black mt-1">{data._count}</h3>
            </div>
            <div className="p-3 bg-primary/10 rounded-xl">
              <ShoppingBag className="h-6 w-6 text-primary" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4 flex items-center gap-1">
            <span className="text-emerald-500 font-bold">Ordenes</span> procesadas hoy
          </p>
        </CardContent>
      </Card>

      <Card className="relative overflow-hidden border-none bg-primary text-primary-foreground shadow-lg shadow-primary/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Ingresos Hoy</p>
              <h3 className="text-3xl font-black mt-1">
                ${data._sum.total?.toLocaleString() || "0.00"}
              </h3>
            </div>
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-md">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs font-medium bg-white/10 w-fit px-2 py-1 rounded-full">
            <TrendingUp className="h-3 w-3 mr-1" />
            Rendimiento diario
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default TodaySales
