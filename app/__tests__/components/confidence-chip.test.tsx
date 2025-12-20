import { render, screen } from '@testing-library/react';
import ConfidenceChip from '../../components/confidence-chip';

describe('Confidence Chip', () => {
  it('Displays Percentage Correctly', () => {
    render(<ConfidenceChip confidence={0.85} />);

    const chip = screen.getByText('85%');
    expect(chip).toBeInTheDocument();
  });

  it('Rounds Percentage To Nearest Integer', () => {
    render(<ConfidenceChip confidence={0.856} />);

    const chip = screen.getByText('86%');
    expect(chip).toBeInTheDocument();
  });

  it('Displays Icon For High Confidence', () => {
    const { container } = render(<ConfidenceChip confidence={0.9} />);

    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
  });

  it('Displays Icon For Medium Confidence', () => {
    const { container } = render(<ConfidenceChip confidence={0.6} />);

    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
  });

  it('Displays Icon For Low Confidence', () => {
    const { container } = render(<ConfidenceChip confidence={0.3} />);

    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
  });
});
