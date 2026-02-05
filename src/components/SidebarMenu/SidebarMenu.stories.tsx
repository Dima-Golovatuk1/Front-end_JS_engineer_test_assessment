import { SidebarMenu } from './SidebarMenu';
import { MemoryRouter } from 'react-router-dom';
import type { Meta } from '@storybook/react';

const meta: Meta<typeof SidebarMenu> = {
    title: 'Navigation/SidebarMenu',
    component: SidebarMenu,
    decorators: [
        (Story, context) => (
            <MemoryRouter>
                {Story(context)}
            </MemoryRouter>
        ),
    ],
};

export default meta;

const mockLinks = [
  { title: 'Головна', link: '/' },
  { 
    title: 'Каталог',
    link: [
      { title: 'Електроніка', link: '/electronics' },
      { 
        title: 'Комп’ютери', 
        link: [
          { title: 'Ноутбуки', link: '/laptops' },
          { title: 'Планшети', link: '/tablets' }
        ] 
      }
    ] 
  },
  { title: 'Контакти', link: '/contacts' }
];

export const Opened = {
  args: {
    isOpen: true,
    links: mockLinks,
  },
};


export const Closed = {
  args: {
    isOpen: false,
    links: mockLinks,
  },
};