import { db } from "@/firebase";
import ContentBox from "@/shared/components/ContentBox";
import {
  Button,
  Card,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { addDoc, collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function NewDiveContainer({ children }: { children: React.ReactNode }) {
  return (
    <Card sx={{ borderRadius: 3, padding: 2 }}>
      <Stack spacing={1}>{children}</Stack>
    </Card>
  );
}

interface DiveFormState {
  diveNumber: string;
  location: string;
  startTime: string;
  endTime: string;
  duration: string;
  gasIn: string;
  gasOut: string;
  gasUsed: string;
  maxDepth: string;
  temperature: string;
  visibility: string;
  buddy: string;
  comments: string;
}

const initialState: DiveFormState = {
  diveNumber: "",
  location: "",
  startTime: "",
  endTime: "",
  duration: "",
  gasIn: "",
  gasOut: "",
  gasUsed: "",
  maxDepth: "",
  temperature: "",
  visibility: "",
  buddy: "",
  comments: "",
};

interface SectionField {
  name: keyof DiveFormState;
  type: string;
  label: string;
  unit?: string;
  multiline?: boolean;
  maxRows?: number;
}

const sections: { title: string; fields: SectionField[] }[] = [
  {
    title: "Dive basics",
    fields: [
      { name: "diveNumber", type: "number", label: "Dive Number" },
      { name: "location", type: "text", label: "Location" },
    ],
  },
  {
    title: "Times",
    fields: [
      { name: "startTime", type: "datetime-local", label: "Start Time" },
      { name: "endTime", type: "datetime-local", label: "End Time" },
      { name: "duration", type: "number", label: "Duration" },
    ],
  },
  {
    title: "Gas",
    fields: [
      { name: "gasIn", type: "number", label: "Gas In", unit: "bar" },
      { name: "gasOut", type: "number", label: "Gas Out", unit: "bar" },
      { name: "gasUsed", type: "number", label: "Gas Used", unit: "bar" },
    ],
  },
  {
    title: "Conditions",
    fields: [
      { name: "maxDepth", type: "number", label: "Max Depth", unit: "m" },
      { name: "temperature", type: "number", label: "Temperature", unit: "°C" },
      { name: "visibility", type: "number", label: "Visibility", unit: "m" },
    ],
  },
  {
    title: "Buddy & comments",
    fields: [
      { name: "buddy", type: "text", label: "Buddy" },
      {
        name: "comments",
        type: "text",
        label: "Comments",
        multiline: true,
        maxRows: 5,
      },
    ],
  },
];

export default function NewDive() {
  const navigate = useNavigate();
  const [form, setForm] = useState<DiveFormState>(initialState);

  const handleChange =
    (field: keyof DiveFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async () => {
    try {
      // Convert numeric-looking strings to numbers, leave blanks as null
      const toNumber = (v: string) => (v === "" ? null : Number(v));

      await addDoc(collection(db, "dives"), {
        diveNumber: toNumber(form.diveNumber),
        location: form.location,
        startTime: form.startTime ? new Date(form.startTime) : null,
        endTime: form.endTime ? new Date(form.endTime) : null,
        duration: toNumber(form.duration),
        gasIn: toNumber(form.gasIn),
        gasOut: toNumber(form.gasOut),
        gasUsed: toNumber(form.gasUsed),
        maxDepth: toNumber(form.maxDepth),
        temperature: toNumber(form.temperature),
        visibility: toNumber(form.visibility),
        buddy: form.buddy,
        comments: form.comments,
      });

      setForm(initialState);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ContentBox>
      <Stack spacing={2} sx={{ p: 2 }}>
        {sections.map((section) => (
          <NewDiveContainer key={section.title}>
            <Typography
              variant="h6"
              component="h3"
              sx={{ mb: 1, color: "text.secondary" }}
            >
              {section.title}
            </Typography>
            {section.fields.map((field) => (
              <TextField
                key={field.name}
                fullWidth
                type={field.type}
                label={field.label}
                value={form[field.name]}
                onChange={handleChange(field.name)}
                slotProps={{
                  input: field.unit
                    ? {
                        endAdornment: (
                          <InputAdornment position="end">
                            {field.unit}
                          </InputAdornment>
                        ),
                      }
                    : undefined,
                }}
                multiline={field.multiline}
                maxRows={field.maxRows}
              />
            ))}
          </NewDiveContainer>
        ))}

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            justifyContent: { xs: "center", sm: "flex-end" },
            px: 1,
            my: 2,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => navigate("/dives")}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            Submit
          </Button>
        </Stack>
      </Stack>
    </ContentBox>
  );
}
