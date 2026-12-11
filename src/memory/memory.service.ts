import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RowDataPacket } from 'mysql2';

@Injectable()
export class MemoryService {
 
  constructor(private readonly db: DatabaseService) {}

  async getHistory(sessionId: string) {
    const [rows] = await this.db.pool.execute<RowDataPacket[]>(
      ` SELECT  conversation_messages.payload
      FROM conversation_messages
      JOIN conversations ON conversations.id= conversation_messages.conversation_id
      WHERE conversations.session_id= ?
      ORDER BY conversation_messages.id ASC`,
      [sessionId],
    );

    return rows.map((row) =>
      typeof row.payload === 'string' ? JSON.parse(row.payload) : row.payload,
    );
  }

  async saveMessages(messages: any[], sessionId: string) {
    const connection = await this.db.pool.getConnection();
    
    try {

      await connection.beginTransaction();
      // check this conversation is exisiting
      await connection.execute(
        `INSERT INTO conversations (session_id)
        VALUES (?)
        ON DUPLICATE KEY UPDATE session_id = session_id`,
        [sessionId],
      );

      const [rows] = await connection.execute<RowDataPacket[]>(
        'SELECT id FROM conversations WHERE session_id = ?',
        [sessionId]
      );

      const conversationId = rows[0].id;

      for (const message of messages) {
        await connection.execute(
          `INSERT INTO conversation_messages
          (conversation_id, payload)
          VALUES (?,?)`,
          [conversationId, JSON.stringify(message)],
        );
      }

      await connection.commit();
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }
}
