import Layout from '@/components/layout/Layout/Layout'
import { WelcomeMessage } from '@/features/dashboard'

function HomePage() {
  // Navigation arrives in Phase 3 (React Router); for now the button is a placeholder.
  return (
    <Layout>
      <WelcomeMessage onStart={() => {}} />
    </Layout>
  )
}

export default HomePage
