
import SolarCard from '../components/dashboard/SolarCard'
import BatteryCard from '../components/dashboard/BatteryCard'
import GridCard from '../components/dashboard/GridCard'
import CarbonCard from '../components/dashboard/CarbonCard'
import PowerFlow from '../components/dashboard/PowerFlow'
import PerformanceGraph from '../components/dashboard/PerformanceGraph'

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <SolarCard />
      <BatteryCard />
      <GridCard />
      <CarbonCard />
      <PowerFlow />
      <PerformanceGraph />
    </div>
  )
}
