import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-12">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-heading font-bold text-gradient-primary mb-4">Xpress-Prime</h3>
            <p className="text-sm text-muted-foreground">Your ultimate streaming destination for movies, series, live TV and more.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link>
              <Link to="/live-tv" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Live TV</Link>
              <Link to="/categories" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Categories</Link>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Legal</h4>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">About Us</span>
              <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">Privacy Policy</span>
              <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">Terms of Service</span>
              <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">Contact</span>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Follow Us</h4>
            <div className="flex gap-3">
              {['Twitter', 'YouTube', 'Instagram'].map(s => (
                <span key={s} className="text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-md hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer">{s}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-6 text-center">
          <p className="text-xs text-muted-foreground">© 2026 Xpress-TV. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
