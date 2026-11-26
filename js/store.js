/**
 * Tunas Toyota Kiara Condong - Global State Store
 */
window.TOYOTA_STORE = {
  activeFilter: 'all',
  searchQuery: '',
  theme: localStorage.getItem('toyota_theme') || 'light',
  selectedVehicle: null,
  leads: []
};
