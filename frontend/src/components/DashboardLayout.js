import React, { useState, useEffect } from 'react';
import { Box, Toolbar, Button } from '@mui/material';
import Topbar from './Topbar';
import Sidebar from './Sidebar';
import CategoryTable from './CategoryTable';
import CategoryFormDialog from './CategoryFormDialog';
import { api } from '../api/api';

export default function DashboardLayout() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const fetchCategories = async () => {
    const res = await api.get('/categories');
    setCategories(res.data);
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    await api.delete(`/categories/${id}`);
    fetchCategories();
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <Topbar />
      <Sidebar categories={categories} onSelect={() => {}} />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Button variant="contained" onClick={() => { setSelectedCategory(null); setDialogOpen(true); }}>Add Category</Button>
        <CategoryTable categories={categories} onEdit={handleEdit} onDelete={handleDelete} />
        <CategoryFormDialog open={dialogOpen} onClose={() => setDialogOpen(false)} category={selectedCategory} onSave={fetchCategories} />
      </Box>
    </Box>
  );
}