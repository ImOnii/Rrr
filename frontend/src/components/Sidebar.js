import React from 'react';
import { Drawer, List, ListItem, ListItemText } from '@mui/material';

export default function Sidebar({ categories, onSelect }) {
  return (
    <Drawer variant="permanent" anchor="left">
      <List>
        {categories.map(c => (
          <ListItem button key={c.id} onClick={() => onSelect(c.id)}>
            <ListItemText primary={c.name} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}