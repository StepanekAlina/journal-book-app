const API_URL = 'http://localhost:5169/api/journals';

export type JournalDto = {
    id: number;
    title: string;
    createdAt: string;
    updatedAt: string;
};

export type CreateJournalDto = {
    title: string;
};

export async function getJournals(): Promise<JournalDto[]> {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Failed to fetch journals');
    }

    return response.json();
}

export async function createJournal(dto: CreateJournalDto): Promise<JournalDto> {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(dto),
    });

    if (!response.ok) {
        throw new Error('Failed to create journal');
    }

    return response.json();
}

export async function updateJournal(
    id: number,
    title: string
): Promise<JournalDto> {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title }),
    });

    if (!response.ok) {
        throw new Error('Failed to update journal');
    }

    return response.json();
}

export async function deleteJournal(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error('Failed to delete journal');
    }
}