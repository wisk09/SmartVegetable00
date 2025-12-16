import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Leaf, Mail, Lock, User } from "lucide-react";

export function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    // Call backend API to register user (profile_picture omitted)
    setIsSubmitting(true);
    const apiBase = (import.meta as any).env?.VITE_API_BASE ?? 'http://localhost:4000';
    fetch(`${apiBase}/api/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: name, email, password }),
    })
      .then(async (res) => {
        setIsSubmitting(false);
        const body = await res.json().catch(() => ({}));
        console.log('Register response', res.status, body);
        if (res.status === 201) {
          navigate('/login');
        } else {
          alert(body?.error || `Registration failed (status ${res.status})`);
        }
      })
      .catch((err) => {
        setIsSubmitting(false);
        console.error(err);
        alert('Network error');
      });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-pastel-green-50 via-cream-50 to-earth-50">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pastel-green-400 to-pastel-green-600 rounded-3xl shadow-2xl mb-4">
            <Leaf className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-pastel-green-800 mb-2">Join EasyGrow</h1>
          <p className="text-earth-600">Start your gardening journey today 🌻</p>
        </div>

        {/* Register Card */}
        <Card className="border-2 border-earth-200 shadow-2xl rounded-3xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-pastel-green-800">Create Your Account</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-earth-700">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-earth-500" />
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sarah Green"
                    className="pl-12 h-12 rounded-2xl border-2 border-earth-200 focus:border-pastel-green-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-earth-700">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-earth-500" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="pl-12 h-12 rounded-2xl border-2 border-earth-200 focus:border-pastel-green-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-earth-700">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-earth-500" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-12 h-12 rounded-2xl border-2 border-earth-200 focus:border-pastel-green-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-earth-700">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-earth-500" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-12 h-12 rounded-2xl border-2 border-earth-200 focus:border-pastel-green-400"
                    required
                  />
                </div>
              </div>

              <div className="flex items-start gap-2">
                <input type="checkbox" className="mt-1 rounded border-earth-300" required />
                <p className="text-xs text-earth-600">
                  I agree to the Terms of Service and Privacy Policy
                </p>
              </div>

              <Button
                type="submit"
                className="w-full bg-pastel-green-500 hover:bg-pastel-green-600 text-white h-12 rounded-2xl shadow-lg"
              >
                Create Account
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-earth-600">
                Already have an account?{" "}
                <Link to="/login" className="text-pastel-green-600 hover:text-pastel-green-700">
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Benefits */}
        <div className="mt-8 p-6 bg-white border-2 border-earth-200 rounded-2xl shadow-md">
          <h3 className="text-pastel-green-800 mb-3">Why Join EasyGrow?</h3>
          <ul className="space-y-2 text-sm text-earth-700">
            <li className="flex items-center gap-2">
              <span className="text-pastel-green-600">✓</span>
              Track unlimited plants and vegetables
            </li>
            <li className="flex items-center gap-2">
              <span className="text-pastel-green-600">✓</span>
              Access expert planting tips and guides
            </li>
            <li className="flex items-center gap-2">
              <span className="text-pastel-green-600">✓</span>
              Get personalized growing recommendations
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
