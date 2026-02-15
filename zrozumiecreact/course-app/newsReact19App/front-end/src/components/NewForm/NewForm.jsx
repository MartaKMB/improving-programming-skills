import { useActionState } from 'react';
import styles from './NewForm.module.css';
import { SubmitButton } from './SubmitButton';

export function NewForm({ onSubmit, onResponse }) {
  function handleSubmit(previousState, formData) {
    const formState = {
      name: formData.get('name'),
      comment: formData.get('comment'),
    };

    if (formData.get('name').length === 0) {
      formState.nameError = true;
    }

    if (formData.get('comment').length === 0) {
      formState.commentError = true;
    }

    if (formState.nameError || formState.commentError) {
      return formState;
    } else {
      const newComment = {
        name: formData.get('name'),
        comment: formData.get('comment'),
      };

      onResponse((comments) => [...comments, newComment]);

      return fetch('http://localhost:3000/comments', {
        body: JSON.stringify({
          name: formData.get('name'),
          comment: formData.get('comment'),
        }),
        method: 'POST',
        headers: {
          'Content-type': 'application/json',
        },
      })
        .then((res) => res.json())
        .then((comment) => {
          onSubmit((comments) => [...comments, comment]);
          return {};
        })
        .catch(() => {
          formState.formError = true;
          return formState;
        });
    }
  }

  const [state, formAction] = useActionState(handleSubmit, {});

  return (
    <form className={styles.form} action={formAction}>
      {state.formError && <p className={styles.error}>Błąd zapisu</p>}
      {state.nameError && (
        <p className={styles.error}>Imię nie moze być puste</p>
      )}
      <label>
        <p>Imię:</p>
        <input type='text' name='name' defaultValue={state.name} />
      </label>
      {state.commentError && (
        <p className={styles.error}>Komentarz nie moze być pusty</p>
      )}

      <label>
        <p>Treść komentarza:</p>
        <textarea
          className={styles.textarea}
          name='comment'
          defaultValue={state.comment}
        />
      </label>

      <SubmitButton />
    </form>
  );
}
