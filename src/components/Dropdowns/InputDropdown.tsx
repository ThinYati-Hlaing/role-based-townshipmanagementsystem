import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import Select from "@mui/material/Select";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";
import { SelectChangeEvent } from "@mui/material/Select";

const ITEM_HEIGHT = 40;
const ITEM_PADDING_TOP = 0;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 300,
    },
  },
};

interface MultipleSelectCheckmarksProps {
  label: string;
  options: string[];
  peopleName: string[];
  setPeopleName: React.Dispatch<React.SetStateAction<string[]>>;
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleChange: (event: SelectChangeEvent<string[]>) => void;
}

const MultipleSelectCheckmarks: React.FC<MultipleSelectCheckmarksProps> = ({
  label,
  options,
  peopleName,
  setPeopleName,
  searchTerm,
  setSearchTerm,
  open,
  setOpen,
  handleChange,
}) => {
  // Filter names based on search input
  const filteredNames = options.filter((name) =>
    name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div>
      <FormControl
        sx={{
          width: 780,
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: "#54c38a",
            },
            "&:hover fieldset": {
              borderColor: "#54c38a", // Border color on hover
            },
            "&.Mui-focused fieldset": {
              borderColor: "#54c38a", // Border color when focused
            },
          },
        }}
      >
        <InputLabel id="demo-multiple-checkbox-label">{label}</InputLabel>
        <Select
          labelId="demo-multiple-checkbox-label"
          id="demo-multiple-checkbox"
          multiple
          value={peopleName}
          onChange={handleChange}
          onOpen={() => setOpen(true)} // Show search field when dropdown opens
          onClose={() => {
            setOpen(false); // Hide search when dropdown closes
            setSearchTerm(""); // Reset search input
          }}
          input={<OutlinedInput label={label} />}
          renderValue={(selected) => selected.join(", ")}
          MenuProps={MenuProps}
        >
          {/* Show search input only when dropdown is open */}
          {open && (
            <MenuItem disableRipple>
              <TextField
                autoFocus
                size="small"
                variant="outlined"
                placeholder="Search..."
                fullWidth
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </MenuItem>
          )}

          {/* Display filtered options */}
          {filteredNames.length > 0 ? (
            filteredNames.map((name) => (
              <MenuItem key={name} value={name}>
                <Checkbox checked={peopleName.includes(name)} />
                <ListItemText primary={name} />
              </MenuItem>
            ))
          ) : (
            <MenuItem disabled>No results found</MenuItem>
          )}
        </Select>
      </FormControl>
    </div>
  );
};
export default MultipleSelectCheckmarks;
