type StatusTone = 'info' | 'error'

type StatusBannerProps = {
  tone: StatusTone
  message: string
}

export const StatusBanner = ({ tone, message }: StatusBannerProps) => {
  return (
    <p className={`status-banner ${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      {message}
    </p>
  )
}
