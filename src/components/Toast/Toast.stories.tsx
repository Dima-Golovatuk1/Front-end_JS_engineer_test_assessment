import { Toast } from "./Toast";

export default {
  title: 'Feedback/Toast',
  component: Toast,
};

export const Success = {
    args: {
        type: 'success',
        duration: 3000,
        btnClose: false,
        title: 'title',
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem rem sit officiis, eum id ex dolorum voluptatibus eligendi reiciendis.",
    }
}

export const Error = {
    args: {
        type: 'error',
        duration: 5000,
        btnClose: false,
        title: 'title',
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem rem sit officiis, eum id ex dolorum voluptatibus eligendi reiciendis.",
    }
}

export const Warning = {
    args: {
        type: 'warning',
        duration: 5000,
        btnClose: true,
        title: 'title',
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem rem sit officiis, eum id ex dolorum voluptatibus eligendi reiciendis.",
    }
}

export const Info = {
    args: {
        type: 'info',
        duration: 10000,
        btnClose: true,
        title: 'title',
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem rem sit officiis, eum id ex dolorum voluptatibus eligendi reiciendis.",
    }
}