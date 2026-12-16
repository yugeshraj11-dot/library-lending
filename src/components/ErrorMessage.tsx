import Button from './Button';

interface Props { message: string; onRetry?: () => void }

export default function ErrorMessage({ message, onRetry }: Props) {
  return (
    <div role="alert" className="error">
      <p>{message}</p>
      {onRetry && <Button onClick={onRetry}>Try again</Button>}
    </div>
  );
}