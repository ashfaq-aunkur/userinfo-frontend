"use client";

import { useState } from "react";
import { createUser } from "@/lib/api";
import { z } from "zod";
import axios from "axios";
import { CreateUserModalProps } from "@/lib/types";

// Zod schema with file validation
const createUserSchema = z.object({
  name: z.string().min(1, "Name is required"),
  age: z.number().min(1, "Age must be positive"),
  nid: z.string().length(17, "NID must be 17 digits"),
  phone_number: z
    .string()
    .regex(/^(?:\+?88)?01[3-9]\d{8}$/, "phone_number must be a valid phone number"),
  avatar: z
    .instanceof(File)
    .optional()
    .refine(
      (file) => !file || file.size <= 2 * 1024 * 1024,
      "File size must be less than 2MB"
    )
    .refine(
      (file) => !file || ["image/jpeg", "image/png", "image/jpg"].includes(file.type),
      "Only .jpg, .jpeg, .png files are allowed"
    ),
});

// Infer the type
type CreateUserFormData = z.infer<typeof createUserSchema>;

export default function CreateUserModal({ onClose, onUserCreated }: CreateUserModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    nid: "",
    phone_number: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      // Validate with Zod
      const validated = createUserSchema.parse({
        ...formData,
        age: parseInt(formData.age),
        avatar: file || undefined,
      });

      // Create FormData for API
      const data = new FormData();
      data.append("name", validated.name);
      data.append("age", validated.age.toString());
      data.append("nid", validated.nid);
      data.append("phone_number", validated.phone_number);
      if (file) data.append("avatar", file);

      setLoading(true);
      await createUser(data);
      onUserCreated();
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Handle Zod validation errors
        const fieldErrors: Record<string, string> = {};
        error.issues.forEach((issue) => {
          if (issue.path[0]) {
            fieldErrors[issue.path[0] as string] = issue.message;
          }
        });
        setErrors(fieldErrors);
      } else if (axios.isAxiosError(error) && error.response?.status === 413) {
        setErrors({ avatar: "File is too large. Maximum size is 2MB." });
      } else if (axios.isAxiosError(error)) {
        setErrors({ general: error.response?.data?.message || "Failed to create user. Please try again." });
      } else {
        setErrors({ general: "Failed to create user. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      // Clear previous error when new file is selected
      setErrors((prev) => ({ ...prev, avatar: "" }));
    }
  };

  return (
    <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Create New User</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {errors.general && (
                <div className="alert alert-danger">{errors.general}</div>
              )}

              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Age</label>
                <input
                  type="number"
                  className={`form-control ${errors.age ? "is-invalid" : ""}`}
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                />
                {errors.age && <div className="invalid-feedback">{errors.age}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">NID</label>
                <input
                  type="text"
                  className={`form-control ${errors.nid ? "is-invalid" : ""}`}
                  value={formData.nid}
                  onChange={(e) => setFormData({ ...formData, nid: e.target.value })}
                />
                {errors.nid && <div className="invalid-feedback">{errors.nid}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  className={`form-control ${errors.phone_number ? "is-invalid" : ""}`}
                  value={formData.phone_number}
                  onChange={(e) =>
                    setFormData({ ...formData, phone_number: e.target.value })
                  }
                  placeholder="01712345678 or +8801712345678"
                />
                {errors.phone_number && (
                  <div className="invalid-feedback">{errors.phone_number}</div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Avatar (Max 2MB)</label>
                <input
                  type="file"
                  className={`form-control ${errors.avatar ? "is-invalid" : ""}`}
                  accept="image/jpeg,image/png,image/jpg"
                  onChange={handleFileChange}
                />
                {file && (
                  <small className="text-muted d-block mt-1">
                    Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                  </small>
                )}
                {errors.avatar && <div className="invalid-feedback d-block">{errors.avatar}</div>}
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Creating..." : "Create User"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}