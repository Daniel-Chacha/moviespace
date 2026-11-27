import { Screen } from "@/src/app/components/screen";
import { movieSources } from "@/src/app/lib/vidsrc";

type PageProps = {
    params: Promise<{ id: string }>
}

export default async function ScreenPage({ params }: PageProps) {
    const resolvedParams = await params;
    const Id = parseInt(resolvedParams.id, 10);

    return (
        <div className="bg-black min-h-screen relative">
            <Screen sources={movieSources(Id)} />
        </div>
    );
}
