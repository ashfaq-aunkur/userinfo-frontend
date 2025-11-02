export interface User {
    id: number;
    name: string;
    age: number;
    nid: string;
    phone_number: string;
    avatar?: string;
}

export interface CreateUserModalProps {
  onClose: () => void;
  onUserCreated: () => void;
}
