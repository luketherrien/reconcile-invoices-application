import { render, screen, fireEvent } from '@testing-library/react';
import OrderTableFilters from '../../components/order-table-filters';
import { Method } from '../../../source/types';

describe('Order Table Filters', () => {
  const mockOnMethodChange = jest.fn();
  const mockOnConfidenceChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Renders Filter Controls', () => {
    render(
      <OrderTableFilters
        selectedMethod="all"
        minConfidence={0}
        onMethodChange={mockOnMethodChange}
        onConfidenceChange={mockOnConfidenceChange}
      />
    );

    expect(screen.getByText('Filters')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByText(/Min Confidence:/)).toBeInTheDocument();
  });

  it('Displays Current Confidence Value', () => {
    render(
      <OrderTableFilters
        selectedMethod="all"
        minConfidence={75}
        onMethodChange={mockOnMethodChange}
        onConfidenceChange={mockOnConfidenceChange}
      />
    );

    expect(screen.getByText('Min Confidence: 75%')).toBeInTheDocument();
  });

  it('Calls OnMethodChange When Method Selected', () => {
    render(
      <OrderTableFilters
        selectedMethod="all"
        minConfidence={0}
        onMethodChange={mockOnMethodChange}
        onConfidenceChange={mockOnConfidenceChange}
      />
    );

    const select = screen.getByRole('combobox');
    fireEvent.mouseDown(select);

    const exactOption = screen.getByText('Exact');
    fireEvent.click(exactOption);

    expect(mockOnMethodChange).toHaveBeenCalledWith(Method.Exact);
  });

  it('Has Slider With Correct Aria Label', () => {
    render(
      <OrderTableFilters
        selectedMethod="all"
        minConfidence={50}
        onMethodChange={mockOnMethodChange}
        onConfidenceChange={mockOnConfidenceChange}
      />
    );

    const slider = screen.getByLabelText('Minimum confidence threshold');
    expect(slider).toBeInTheDocument();
  });
});
