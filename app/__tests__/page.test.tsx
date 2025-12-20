import { render } from '@testing-library/react';
import Home from '@/app/page';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

describe('Home', () => {
  it('Renders Without Crashing', () => {
    const { container } = render(<Home />);
    expect(container).toBeInTheDocument();
  });
});
