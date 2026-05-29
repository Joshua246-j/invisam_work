import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function HomePage() {
  return (
    <main className="space-y-8 p-10">
      <section>
        <h1 className="text-primary text-4xl font-bold">
          Institution Management UI
        </h1>

        <p className="text-secondary mt-2">Design system verification page</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Buttons</h2>

        <div className="flex gap-4">
          <Button>Primary</Button>

          <Button variant="secondary">Secondary</Button>

          <Button variant="destructive">Danger</Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Inputs</h2>

        <Input placeholder="Enter student name" />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Cards</h2>

        <Card>
          <CardContent className="p-6">
            Institution dashboard preview card
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Colors</h2>

        <div className="flex gap-4">
          <div className="bg-primary h-20 w-20 rounded" />
          <div className="bg-secondary h-20 w-20 rounded" />
          <div className="bg-success h-20 w-20 rounded" />
          <div className="bg-warning h-20 w-20 rounded" />
          <div className="bg-danger h-20 w-20 rounded" />
        </div>
      </section>
    </main>
  );
}
