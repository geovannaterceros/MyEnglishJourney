import Button from '@/components/ui/Button/Button'
import Card from '@/components/ui/Card/Card'
import styles from './WelcomeMessage.module.css'

function WelcomeMessage({ onStart }) {
  return (
    <Card title="Welcome to MyEnglishJourney">
      <p className={styles.text}>
        Your personal space to learn English step by step.
      </p>
      <div className={styles.actions}>
        <Button onClick={onStart}>Start learning</Button>
      </div>
    </Card>
  )
}

export default WelcomeMessage
