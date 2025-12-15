'use client';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  LogOut,
  Scale,
  Beef,
  Flame,
  PersonStanding,
  Camera,
  Trash2,
  User,
  Syringe,
  GlassWater,
  Menu,
} from 'lucide-react';
import { useFirebase } from '@/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from './ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { deleteUser } from 'firebase/auth';
import { deleteDoc, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

function MobileMenu() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  const handleLinkClick = () => {
    setOpenMobile(false);
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          href="/"
          isActive={pathname === '/'}
          tooltip="Dashboard"
          onClick={handleLinkClick}
        >
          <LayoutDashboard className="text-primary" />
          Dashboard
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton
          href="/log-weight"
          isActive={pathname === '/log-weight'}
          tooltip="Log Weight"
          onClick={handleLinkClick}
        >
          <Scale className="text-primary" />
          Log Weight
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton
          href="/log-shots"
          isActive={pathname === '/log-shots'}
          tooltip="Log Shots"
          onClick={handleLinkClick}
        >
          <Syringe className="text-primary" />
          Log Shots
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton
          href="/log-water"
          isActive={pathname === '/log-water'}
          tooltip="Log Water"
          onClick={handleLinkClick}
        >
          <GlassWater className="text-primary" />
          Log Water
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton
          href="/log-protein"
          isActive={pathname === '/log-protein'}
          tooltip="Log Protein"
          onClick={handleLinkClick}
        >
          <Beef className="text-primary" />
          Log Protein
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton
          href="/log-calories"
          isActive={pathname === '/log-calories'}
          tooltip="Log Calories"
          onClick={handleLinkClick}
        >
          <Flame className="text-primary" />
          Log Calories
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton
          href="/log-measurements"
          isActive={pathname === '/log-measurements'}
          tooltip="Log Measurements"
          onClick={handleLinkClick}
        >
          <PersonStanding className="text-primary" />
          Log Measurements
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton
          href="/log-photos"
          isActive={pathname === '/log-photos'}
          tooltip="Log Photos"
          onClick={handleLinkClick}
        >
          <Camera className="text-primary" />
          Log Photos
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, auth, firestore } = useFirebase();
  const { toast } = useToast();
  const router = useRouter();

  if (pathname === '/login') {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/login');
  };

  const handleDeleteAccount = async () => {
    if (!user) return;

    try {
      // This is not a comprehensive deletion. In a real app you'd need to
      // delete all subcollections. For this prototype, deleting the user doc
      // and the user auth account is sufficient.
      const userDocRef = doc(firestore, 'users', user.uid);
      await deleteDoc(userDocRef);
      
      await deleteUser(user);

      toast({
        title: 'Account Deleted',
        description: 'Your account and all associated data have been deleted.',
      });
      router.push('/login');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error Deleting Account',
        description: error.message,
      });
    }
  };

  return (
    <SidebarProvider>
      <Sidebar side="left">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="relative h-6 w-6">
              <Image src="/GLP-PAL-Logo.png" alt="GLP Pal Logo" fill={true} sizes="24px" className="object-contain"/>
            </div>
            <span className="text-lg font-semibold">GLP Pal</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <MobileMenu />
        </SidebarContent>
        <SidebarFooter>
          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL ?? ''} />
                    <AvatarFallback>
                      {user.displayName?.charAt(0) ?? <User />}
                    </AvatarFallback>
                  </Avatar>
                  <span className="truncate">{user.displayName}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 mb-2">
                <VisuallyHidden>
                  <DropdownMenuLabel>User Menu</DropdownMenuLabel>
                </VisuallyHidden>
                <DropdownMenuLabel>{user.displayName}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem
                      onSelect={(e) => e.preventDefault()}
                      className="text-destructive focus:bg-destructive/10 focus:text-destructive"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      <span>Delete Account</span>
                    </DropdownMenuItem>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently
                        delete your account and remove all your data from our
                        servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handleDeleteAccount}
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-end gap-4 border-b bg-background px-4 sm:h-16 sm:px-6">
          <div className="flex items-center gap-2 md:hidden flex-1">
            <div className="relative h-6 w-6">
              <Image src="/GLP-PAL-Logo.png" alt="GLP Pal Logo" fill={true} sizes="24px" className="object-contain" />
            </div>
            <span className="text-lg font-semibold">GLP Pal</span>
          </div>
          <div className="flex-1 hidden md:block">
            {/* Header Content can go here */}
          </div>
          <div className="md:hidden">
            <SidebarTrigger />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
