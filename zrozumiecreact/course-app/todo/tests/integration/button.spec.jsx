import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { expect, test } from '@jest/globals';

import { Button } from '../../src/components/Button/Button.jsx';

test('Properlu renders passed text', () => {
  render(<Button>Kliknij mnie!</Button>);
  expect(screen.getByRole('button')).toHaveTextContent('Kliknij mnie!');
});

test('Calls onClick handler when clicked', () => {
    const onClicbButton = jest.fn(() => console.log("Button clicked"));
    render(<Button onClick={onClicbButton} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onClicbButton).toHaveBeenCalled();
});
