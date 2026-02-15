import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import { RenderList } from '../../src/components/RenderList/RenderList';

test('Properly renders data', async () => {
    window.fetch = jest.fn(() => {
        return {
            then: () => {
                return {
                    then: (cb) => {
                        return cb([
                            { name: 'Item 1' },
                            { name: 'Item 2' }
                        ]);
                    },
                };
            },
        };
    });

  render(<RenderList />);
  expect(await screen.findByText('Item 1')).toBeVisible();
  expect(await screen.findByText('Item 2')).toBeVisible();
});
