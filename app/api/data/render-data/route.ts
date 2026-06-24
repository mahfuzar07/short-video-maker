import {prisma} from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const query = await prisma.renderData.findFirstOrThrow({where: {id: body.id}});

        // console.log(query);

        return NextResponse.json({data: query});
    } catch (error) {
        return NextResponse.json({message: 'Error'}, {status: 500});
    }
}