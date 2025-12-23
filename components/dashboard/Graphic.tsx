import { Package } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card'
import { getTotalMoneyOfMonth } from '@/lib/actions/ordersAction'
import { SalesLineChart } from './SalesLineChart';

const Graphic = async () => {
    const data = await getTotalMoneyOfMonth();
  return (
    <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventas del Mes</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <SalesLineChart data={data}/>
          </CardContent>
        </Card>
  )
}

export default Graphic
