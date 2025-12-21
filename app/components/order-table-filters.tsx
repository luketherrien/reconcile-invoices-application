import { Box, FormControl, InputLabel, Select, MenuItem, Slider, Typography, SxProps, Theme } from '@mui/material';
import { Method } from '../../source/types';
import MethodChip from './method-chip';

const ALL_METHODS = 'all';
const MIN_CONFIDENCE = 0;
const MAX_CONFIDENCE = 100;

interface OrderTableFiltersProps {
  selectedMethod: 'all' | Method;
  minConfidence: number;
  onMethodChange: (method: 'all' | Method) => void;
  onConfidenceChange: (confidence: number) => void;
}

const containerStyles: SxProps<Theme> = {
  mb: 3,
  p: 2,
  bgcolor: 'grey.50',
  borderRadius: 1,
};

const filtersRowStyles: SxProps<Theme> = {
  display: 'flex',
  gap: 3,
  alignItems: 'center',
};

const formControlStyles: SxProps<Theme> = {
  minWidth: 200,
};

const sliderBoxStyles: SxProps<Theme> = {
  flex: 1,
  maxWidth: 300,
};

export default function OrderTableFilters({
  selectedMethod,
  minConfidence,
  onMethodChange,
  onConfidenceChange,
}: OrderTableFiltersProps) {
  return (
    <Box sx={containerStyles}>
      <Typography variant="h6" gutterBottom>
        Filters
      </Typography>
      <Box sx={filtersRowStyles}>
        <FormControl sx={formControlStyles}>
          <InputLabel>Method</InputLabel>
          <Select
            value={selectedMethod}
            label="Method"
            onChange={(event) => onMethodChange(event.target.value as 'all' | Method)}
            renderValue={(value) => {
              if (value === ALL_METHODS) return 'All Methods';
              return <MethodChip method={value as Method} />;
            }}
          >
            <MenuItem value={ALL_METHODS}>All Methods</MenuItem>
            <MenuItem value={Method.Exact}>
              <MethodChip method={Method.Exact} />
            </MenuItem>
            <MenuItem value={Method.Fuzzy}>
              <MethodChip method={Method.Fuzzy} />
            </MenuItem>
            <MenuItem value={Method.LLM}>
              <MethodChip method={Method.LLM} />
            </MenuItem>
          </Select>
        </FormControl>

        <Box sx={sliderBoxStyles}>
          <Typography gutterBottom>
            Min Confidence: {minConfidence}%
          </Typography>
          <Slider
            value={minConfidence}
            onChange={(_event, value) => onConfidenceChange(value as number)}
            min={MIN_CONFIDENCE}
            max={MAX_CONFIDENCE}
            valueLabelDisplay="auto"
            aria-label="Minimum confidence threshold"
          />
        </Box>
      </Box>
    </Box>
  );
}
