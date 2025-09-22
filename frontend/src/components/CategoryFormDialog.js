import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import { api } from '../api/api';

export default function CategoryFormDialog({ open, onClose, category, onSave }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if(category){
      setName(category.name);
      setDescription(category.description);
    } else {
      setName(''); setDescription('');
    }
  }, [category]);

  const handleSave = async () => {
    if(category){
      await api.put(`/categories/${category.id}`, { name, description });
    } else {
      await api.post('/categories', { name, description });
    }
    onSave();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{category ? 'Edit Category' : 'Add Category'}</DialogTitle>
      <DialogContent>
        <TextField autoFocus margin="dense" label="Name" fullWidth value={name} onChange={e => setName(e.target.value)} />
        <TextField margin="dense" label="Description" fullWidth value={description} onChange={e => setDescription(e.target.value)} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">{category ? 'Update' : 'Add'}</Button>
      </DialogActions>
    </Dialog>
  );
}