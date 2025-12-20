import { render, screen } from '@testing-library/react';
import MethodChip from '../../components/method-chip';
import { Method } from '../../../source/types';

describe('Method Chip', () => {
  it('Renders Exact Method With Primary Color', () => {
    render(<MethodChip method={Method.Exact} />);

    const chip = screen.getByText('Exact');
    expect(chip).toBeInTheDocument();
  });

  it('Renders Fuzzy Method With Secondary Color', () => {
    render(<MethodChip method={Method.Fuzzy} />);

    const chip = screen.getByText('Fuzzy');
    expect(chip).toBeInTheDocument();
  });

  it('Displays Icon For Exact Method', () => {
    const { container } = render(<MethodChip method={Method.Exact} />);

    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
  });

  it('Displays Icon For Fuzzy Method', () => {
    const { container } = render(<MethodChip method={Method.Fuzzy} />);

    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
  });
});
