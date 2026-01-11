import { theme } from "@/styles/themes";


export const resultadoStyles = {
  card: {
    background: theme.colors.background,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: '12px',
    padding: '20px',
    width: '100%',
    maxWidth: '420px',
    marginTop: '20px',
    boxShadow: theme.shadow.md,
  },
  title: {
    fontSize: '1.1rem',
    fontWeight: 600,
    marginBottom: '12px',
    color: theme.colors.primary,
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: `1px solid ${theme.colors.divider}`,
    fontSize: '0.95rem',
  },
};