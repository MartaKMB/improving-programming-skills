import { useFormStatus } from 'react-dom';
import styles from './NewForm.module.css';

export function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className={styles.submitButton}>
      {pending ? 'Zapisuję...' : 'Zapisz'}
    </button>
  );
}
