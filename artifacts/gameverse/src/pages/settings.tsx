import React from 'react';
import { Settings as SettingsIcon, Monitor, Volume2, User } from 'lucide-react';

export default function Settings() {
  return (
    <div className="py-12 px-6 md:px-12 pb-24 max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-black tracking-tight text-foreground mb-2 flex items-center gap-3">
          <SettingsIcon className="w-8 h-8 text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground">Manage your GameVerse preferences.</p>
      </div>

      <div className="space-y-6">
        <div className="bg-card border border-border/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6 border-b border-border/50 pb-4">
            <User className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Profile</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">Username</label>
              <input type="text" defaultValue="PlayerOne" className="w-full bg-background border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">Avatar Color</label>
              <div className="flex gap-2">
                {['bg-primary', 'bg-blue-500', 'bg-green-500', 'bg-red-500', 'bg-yellow-500', 'bg-pink-500'].map(c => (
                  <button key={c} className={`w-10 h-10 rounded-full ${c} border-2 border-transparent focus:border-white transition-all hover:scale-110`} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6 border-b border-border/50 pb-4">
            <Monitor className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Display & Performance</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">Hardware Acceleration</h4>
                <p className="text-sm text-muted-foreground">Use GPU for emulator rendering when available</p>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">Reduce Motion</h4>
                <p className="text-sm text-muted-foreground">Disable UI animations for better performance</p>
              </div>
              <div className="w-12 h-6 bg-muted rounded-full relative cursor-pointer border border-border">
                <div className="absolute left-1 top-1 w-4 h-4 bg-muted-foreground rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6 border-b border-border/50 pb-4">
            <Volume2 className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Audio</h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-muted-foreground">Master Volume</label>
                <span className="text-sm font-mono text-primary">80%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary w-4/5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
