import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../contexts/ThemeContext';
import { AuthProvider } from '../contexts/AuthContext';

import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { StateCard } from '../components/common/StateCard';
import { DestinationCard } from '../components/common/DestinationCard';
import { Header } from '../components/common/Header';
import { Footer } from '../components/common/Footer';
import { TopicHub } from '../pages/TopicHub';
import { NotFound } from '../pages/NotFound';
import { Home } from '../pages/Home';

// Helper wrapper with Router and Contexts
const renderWithProviders = (ui) => {
  return render(
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>{ui}</BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

describe('Frontend UI Components & Pages', () => {
  it('renders LoadingSpinner with customized message and accessible role', () => {
    render(<LoadingSpinner size="lg" message="Synthesizing historical facts..." />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Synthesizing historical facts...')).toBeInTheDocument();
  });

  it('renders SkeletonLoader with specified card count', () => {
    const { container } = render(<SkeletonLoader count={4} />);
    const cards = container.querySelectorAll('.animate-pulse > div');
    expect(cards.length).toBe(4);
  });

  it('renders Breadcrumbs navigation trail correctly', () => {
    renderWithProviders(
      <Breadcrumbs
        items={[
          { label: 'States Directory', path: '/states' },
          { label: 'Rajasthan' },
        ]}
      />
    );
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('States Directory')).toBeInTheDocument();
    expect(screen.getByText('Rajasthan')).toBeInTheDocument();
  });

  it('renders StateCard with territory metadata, capital, and region', () => {
    const mockState = {
      _id: 'state-123',
      name: 'Kerala',
      slug: 'kerala',
      type: 'state',
      capital: 'Thiruvananthapuram',
      region: 'South',
      overview: "Known as 'God's Own Country', celebrated for its backwaters and high literacy rate.",
      demographics: {
        population: 34630192,
        literacyRate: 94.0,
      },
      culture: {
        danceForms: ['Kathakali', 'Mohiniyattam'],
      },
    };

    renderWithProviders(<StateCard state={mockState} />);
    expect(screen.getByText('Kerala')).toBeInTheDocument();
    expect(screen.getByText(/Thiruvananthapuram/)).toBeInTheDocument();
    expect(screen.getByText(/South/)).toBeInTheDocument();
    expect(screen.getByText(/Explore Complete Profile/)).toBeInTheDocument();
  });

  it('renders DestinationCard with category badge and landmarks', () => {
    const mockDest = {
      _id: 'dest-456',
      name: 'Hampi Monuments',
      slug: 'hampi-monuments',
      category: 'heritage',
      city: 'Vijayanagara',
      stateName: 'Karnataka',
      description: 'Capital of the historic Vijayanagara Empire with stone chariot and temple complexes.',
      highlights: ['Stone Chariot', 'Virupaksha Temple'],
    };

    renderWithProviders(<DestinationCard destination={mockDest} />);
    expect(screen.getByText('Hampi Monuments')).toBeInTheDocument();
    expect(screen.getByText(/Vijayanagara, Karnataka/)).toBeInTheDocument();
    expect(screen.getByText('Stone Chariot')).toBeInTheDocument();
  });

  it('renders Header brand title and primary navigation links', () => {
    renderWithProviders(<Header />);
    expect(screen.getByText('RashtraLink')).toBeInTheDocument();
    expect(screen.getByText('States & UTs')).toBeInTheDocument();
    expect(screen.getByText('India Map')).toBeInTheDocument();
    expect(screen.getByText('AI Guide')).toBeInTheDocument();
    expect(screen.getByText('Learning')).toBeInTheDocument();
    expect(screen.getByText('Trip Planner')).toBeInTheDocument();
  });

  it('renders Footer with links, methodology, and attribution', () => {
    renderWithProviders(<Footer />);
    const brandOccurrences = screen.getAllByText(/RashtraLink AI Guide/);
    expect(brandOccurrences.length).toBeGreaterThan(0);
    expect(screen.getByText(/28 Indian States/)).toBeInTheDocument();
    expect(screen.getByText(/Methodology & Sources/)).toBeInTheDocument();
  });

  it('renders TopicHub with curated educational pillars and state picks', () => {
    renderWithProviders(<TopicHub topicKey="food" />);
    const headings = screen.getAllByText('Indian Gastronomy & Regional Cuisines');
    expect(headings.length).toBeGreaterThan(0);
    expect(screen.getByText('Flavours & Spices')).toBeInTheDocument();
    expect(screen.getByText(/North Indian Culinary Heritage/)).toBeInTheDocument();
  });

  it('renders NotFound 404 page with home navigation fallback', () => {
    renderWithProviders(<NotFound />);
    expect(screen.getByText('Error 404')).toBeInTheDocument();
    expect(screen.getByText('Destination Not Found')).toBeInTheDocument();
    expect(screen.getByText('Return Home')).toBeInTheDocument();
  });

  it('renders Home landing page hero, bento showcase, rotating facts, and accessible landmarks', async () => {
    renderWithProviders(<Home />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Living Atlas/i);
    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /Incredible India iconic landmarks showcase/i })).toBeInTheDocument();
    expect(screen.getByText(/One Platform, Six Ways to Explore India/i)).toBeInTheDocument();
    expect(screen.getByText(/GeoGuesser: India Edition/i)).toBeInTheDocument();
    expect(screen.getByText(/UNESCO World Heritage Explorer/i)).toBeInTheDocument();
    expect(screen.getByText(/Explore All 26 Destinations/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText('Andhra Pradesh')).toBeInTheDocument();
    });
  });
});
