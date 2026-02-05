import { Input } from "./Input";

export default {
    title: 'Forms/Input',
    component: Input,
};

export const Text = {
    args: {
        type: 'text',
        placeholder: 'Enter comments...',
        clearable: true,
    }
}

export const Password = {
    args: {
        type: 'password',
        placeholder: 'Enter password...',
        clearable: true,
    },
};

export const Number = {
    args: {
        type: 'number',
        placeholder: 'Enter your num...',
        clearable: false,
    }
}

export const Email = {
    args: {
        type: 'email',
        placeholder: 'Enter email...',
        clearable: true,
    },
};