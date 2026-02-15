import { render, screen, fireEvent } from '@testing-library/react';

import { Form } from '../../src/components/Form/Form.jsx';

test('Passes input value to a callback passed via onFormSubmit', () => {
  const text = "Any text";
    const handleFormSubmit = jest.fn(value => console.log('Form submitted with value:', value));
  render(<Form onFormSubmit={handleFormSubmit} />);
  
  const inputElement = screen.getByTestId('input-form');
  const buttonElement = screen.getByRole('button');

  fireEvent.change(inputElement, { target: { value: text } });
  fireEvent.submit(buttonElement);

  expect(handleFormSubmit).toHaveBeenCalledWith(text);
});
