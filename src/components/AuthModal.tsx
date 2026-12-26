import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UNIVERSITIES } from '@/data/dummyData';
import { loginUser, signUpUser } from '@/data/store';
import { useToast } from '@/hooks/use-toast';
import renovareLogo from '@/assets/renovare-logo.png';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'login' | 'signup';
  onSuccess: () => void;
}

const AuthModal = ({ isOpen, onClose, initialTab = 'login', onSuccess }: AuthModalProps) => {
  const [tab, setTab] = useState<'login' | 'signup'>(initialTab);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const { toast } = useToast();

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupUniversity, setSignupUniversity] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirm, setSignupConfirm] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = loginUser(loginEmail, loginPassword);
    if (user) {
      toast({ title: 'Welcome back!', description: `Logged in as ${user.name}` });
      onSuccess();
      onClose();
    } else {
      toast({ title: 'Login failed', description: 'Invalid email or password. Try priya@du.ac.in / password123', variant: 'destructive' });
    }
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (signupPassword !== signupConfirm) {
      toast({ title: 'Passwords don\'t match', variant: 'destructive' });
      return;
    }
    if (!agreedTerms) {
      toast({ title: 'Please accept Terms & Conditions', variant: 'destructive' });
      return;
    }
    signUpUser({ name: signupName, email: signupEmail, password: signupPassword, university: signupUniversity });
    setSuccess(true);
    toast({ title: 'Account created!', description: 'Welcome to RENOVARE!' });
    setTimeout(() => {
      setSuccess(false);
      onSuccess();
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-background rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto z-10"
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.95 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {/* Success overlay */}
            <AnimatePresence>
              {success && (
                <motion.div
                  className="absolute inset-0 z-20 bg-background rounded-lg flex flex-col items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    className="w-16 h-16 rounded-full bg-renovare-green flex items-center justify-center mb-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <Check size={32} className="text-white" />
                  </motion.div>
                  <p className="font-heading text-xl font-bold text-foreground">Welcome to RENOVARE!</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Header */}
            <div className="flex items-center justify-between p-6 pb-4">
              <img src={renovareLogo} alt="RENOVARE" className="h-8 object-contain" />
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex px-6 gap-0 border-b border-border">
              {(['login', 'signup'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`flex-1 py-3 font-heading text-sm font-semibold uppercase tracking-wide transition-all relative ${
                    tab === t ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {t === 'login' ? 'Login' : 'Sign Up'}
                  {tab === t && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                      layoutId="authTab"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {tab === 'login' ? (
                  <motion.form
                    key="login"
                    onSubmit={handleLogin}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4"
                  >
                    <div>
                      <Label className="font-heading text-sm">Email</Label>
                      <Input
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="your.email@college.edu"
                        className="mt-1.5 focus:ring-primary focus:border-primary focus:shadow-[0_0_0_3px_hsl(353_82%_50%/0.15)]"
                        required
                      />
                    </div>
                    <div>
                      <Label className="font-heading text-sm">Password</Label>
                      <div className="relative mt-1.5">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="pr-10 focus:ring-primary focus:border-primary focus:shadow-[0_0_0_3px_hsl(353_82%_50%/0.15)]"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground font-heading hover:bg-renovare-red-hover transition-all hover:scale-[1.02] active:scale-[0.97]"
                    >
                      LOGIN
                    </Button>
                    <p className="text-center text-xs text-muted-foreground">
                      Demo: priya@du.ac.in / password123
                    </p>
                  </motion.form>
                ) : (
                  <motion.form
                    key="signup"
                    onSubmit={handleSignUp}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4"
                  >
                    <div>
                      <Label className="font-heading text-sm">Full Name</Label>
                      <Input
                        value={signupName}
                        onChange={(e) => setSignupName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 focus:shadow-[0_0_0_3px_hsl(353_82%_50%/0.15)]"
                        required
                      />
                    </div>
                    <div>
                      <Label className="font-heading text-sm">College Email</Label>
                      <Input
                        type="email"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="your.name@college.edu"
                        className="mt-1.5 focus:shadow-[0_0_0_3px_hsl(353_82%_50%/0.15)]"
                        required
                      />
                    </div>
                    <div>
                      <Label className="font-heading text-sm">University</Label>
                      <select
                        value={signupUniversity}
                        onChange={(e) => setSignupUniversity(e.target.value)}
                        className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:shadow-[0_0_0_3px_hsl(353_82%_50%/0.15)] focus:outline-none"
                        required
                      >
                        <option value="">Select your university</option>
                        {UNIVERSITIES.map((u) => (
                          <option key={u} value={u}>{u}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label className="font-heading text-sm">Password</Label>
                      <div className="relative mt-1.5">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          value={signupPassword}
                          onChange={(e) => setSignupPassword(e.target.value)}
                          placeholder="Create a password"
                          className="pr-10 focus:shadow-[0_0_0_3px_hsl(353_82%_50%/0.15)]"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <Label className="font-heading text-sm">Confirm Password</Label>
                      <div className="relative mt-1.5">
                        <Input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={signupConfirm}
                          onChange={(e) => setSignupConfirm(e.target.value)}
                          placeholder="Confirm your password"
                          className="pr-10 focus:shadow-[0_0_0_3px_hsl(353_82%_50%/0.15)]"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        >
                          {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedTerms}
                        onChange={(e) => setAgreedTerms(e.target.checked)}
                        className="mt-1 accent-primary"
                      />
                      <span className="font-body text-xs text-muted-foreground">
                        I agree to the Terms & Conditions and Privacy Policy
                      </span>
                    </label>
                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground font-heading hover:bg-renovare-red-hover transition-all hover:scale-[1.02] active:scale-[0.97]"
                    >
                      CREATE ACCOUNT
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
